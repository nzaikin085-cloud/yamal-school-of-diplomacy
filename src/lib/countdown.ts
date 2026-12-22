import { DEADLINE_MS } from '../data/siteContent';

export interface CountdownParts {
  totalMs: number;
  isExpired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function getCountdownParts(nowMs: number, targetMs: number = DEADLINE_MS): CountdownParts {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return {
      totalMs: 0,
      isExpired: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalMs: diff,
    isExpired: false,
    days,
    hours,
    minutes,
    seconds,
  };
}

export function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export function pluralRu(
  number: number,
  forms: readonly [one: string, few: string, many: string]
): string {
  const abs = Math.abs(Math.trunc(number));
  const mod100 = abs % 100;
  const mod10 = abs % 10;

  if (mod100 >= 11 && mod100 <= 19) {
    return forms[2];
  }
  if (mod10 === 1) {
    return forms[0];
  }
  if (mod10 >= 2 && mod10 <= 4) {
    return forms[1];
  }
  return forms[2];
}

export const DAY_FORMS = ['день', 'дня', 'дней'] as const;
export const HOUR_FORMS = ['час', 'часа', 'часов'] as const;
export const MINUTE_FORMS = ['минута', 'минуты', 'минут'] as const;
export const SECOND_FORMS = ['секунда', 'секунды', 'секунд'] as const;
