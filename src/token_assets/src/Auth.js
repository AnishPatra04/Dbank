import {
  AnonymousIdentity
} from "@dfinity/agent";

export async function login() {

  window.location.reload();
}

export async function logout() {

  window.location.reload();
}

export async function isAuthenticated() {

  return true;
}

export async function getIdentity() {

  return new AnonymousIdentity();
}