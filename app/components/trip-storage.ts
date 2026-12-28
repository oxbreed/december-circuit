"use client";

import { useSyncExternalStore } from "react";
import type { TripKind } from "../trip";

const KEY = "dirtydecember-trip";
const CHANGE = "dirtydecember-trip-change";
const EMPTY = "[]";

export type TripItem = {
  kind: TripKind;
  id: string;
  /** Optional itinerary day, 1–7. Older saved rows omit this. */
  day?: number;
};

function isTripItem(value: unknown): value is TripItem {
  if (!value || typeof value !== "object") return false;
  const item = value as { kind?: unknown; id?: unknown; day?: unknown };
  const dayOk =
    item.day === undefined ||
    (typeof item.day === "number" && Number.isInteger(item.day) && item.day >= 1 && item.day <= 7);
  return (
    (item.kind === "event" || item.kind === "place") &&
    typeof item.id === "string" &&
    item.id.length > 0 &&
    dayOk
  );
}

export function readTripItems(): TripItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isTripItem);
  } catch {
    return [];
  }
}

function snapshot() {
  return JSON.stringify(readTripItems());
}

function write(items: TripItem[]) {
  window.localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CHANGE));
}

function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) listener();
  };
  window.addEventListener(CHANGE, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE, listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useTripItems() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => EMPTY);
  const parsed: unknown = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed.filter(isTripItem) : [];
}

export function toggleTrip(item: TripItem) {
  const items = readTripItems();
  const index = items.findIndex((row) => row.kind === item.kind && row.id === item.id);
  if (index === -1) items.push(item);
  else items.splice(index, 1);
  write(items);
}

export function removeTrip(item: TripItem) {
  write(readTripItems().filter((row) => !(row.kind === item.kind && row.id === item.id)));
}

export function replaceTripItems(items: TripItem[]) {
  write(items.filter((row) => isTripItem(row)));
}

export function setTripDay(item: TripItem, day: number | undefined) {
  write(
    readTripItems().map((row) =>
      row.kind === item.kind && row.id === item.id
        ? { ...row, ...(day ? { day } : { day: undefined }) }
        : row,
    ),
  );
}
