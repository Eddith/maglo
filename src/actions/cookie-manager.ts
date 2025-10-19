"use server";

import { cookies } from "next/headers";

/**
 * @note Using Next.js cookies() for server-side cookie management
 */
export async function setCookie(key: string, value: string) {
  if (!key) {
    return;
  }

  const cookieStore = await cookies();
  cookieStore.set(key, value);
}

export async function deleteCookie(key: string) {
  const cookieStore = await cookies();
  cookieStore.delete(key);
}

export async function deleteCookies(keys: string[]) {
  const cookieStore = await cookies();
  keys.forEach((key) => {
    cookieStore.delete(key);
  });
}

export async function getCookie(key: string) {
  const cookieStore = await cookies();
  const value = cookieStore.get(key);

  if (!value) {
    return null;
  }
  return { value: value.value };
}

export async function getAllCookies() {
  const cookieStore = await cookies();
  const items: { name: string; value: string }[] = [];

  cookieStore.getAll().forEach((cookie) => {
    items.push({ name: cookie.name, value: cookie.value });
  });

  return items;
}
