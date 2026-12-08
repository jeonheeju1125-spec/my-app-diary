// 군것질 기록을 읽고 쓰는 곳입니다. 달력 화면과 날짜 화면이 함께 씁니다.
// 기록은 이 브라우저 안(localStorage, 브라우저가 주는 작은 저장 공간)에 저장됩니다.
// 그래서 새로고침해도 남아 있지만, 다른 컴퓨터나 다른 브라우저에서는 보이지 않습니다.

import { useSyncExternalStore } from "react";
import { type Snack, sampleSnacks } from "@/data/sample-activities";
import { todayString } from "@/lib/dates";

const STORAGE_KEY = "snack-log";
const listeners = new Set<() => void>();
let memoryRaw: string | null = null; // 브라우저 저장 공간을 못 쓸 때 대신 쓰는 곳
let cachedRaw: string | null | undefined;
let cachedSnacks: Snack[] = sampleSnacks;

function getRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return memoryRaw;
  }
}

function setRaw(raw: string) {
  memoryRaw = raw;
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // 저장 공간을 못 쓰면 이 화면이 열려 있는 동안만 기억합니다.
  }
}

// 저장된 기록을 읽습니다. 아직 직접 적은 기록이 없으면 예시를 돌려줍니다.
function readSnacks(): Snack[] {
  const raw = getRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    if (raw === null) {
      cachedSnacks = sampleSnacks;
    } else {
      try {
        const parsed: unknown = JSON.parse(raw);
        cachedSnacks = Array.isArray(parsed) ? (parsed as Snack[]) : [];
      } catch {
        cachedSnacks = [];
      }
    }
  }
  return cachedSnacks;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // 같은 앱을 연 다른 탭에서 기록을 바꿔도 따라 바뀌게 합니다.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function saveSnacks(next: Snack[]) {
  setRaw(JSON.stringify(next));
  listeners.forEach((listener) => listener());
}

// 화면에서 쓰는 도구: 지금 기록 목록과, 기록을 더하고 지우는 방법을 돌려줍니다.
export function useSnacks() {
  const snacks = useSyncExternalStore(subscribe, readSnacks, () => sampleSnacks);
  const showingSamples = snacks === sampleSnacks;

  function addSnack(snack: Snack) {
    // 처음 직접 적으면 예시 기록은 치우고 내 기록만 남깁니다.
    saveSnacks(showingSamples ? [snack] : [...snacks, snack]);
  }

  function removeSnack(id: string) {
    saveSnacks(snacks.filter((snack) => snack.id !== id));
  }

  return { snacks, showingSamples, addSnack, removeSnack };
}

// 오늘 날짜("연-월-일")를 돌려줍니다. 서버에서 화면을 미리 만들 때는 null입니다.
// (서버가 미리 만든 날짜와 실제 오늘이 다를 수 있어서, 브라우저에서만 오늘을 셉니다.)
function subscribeNothing() {
  return () => {};
}
export function useToday() {
  return useSyncExternalStore(subscribeNothing, todayString, () => null);
}
