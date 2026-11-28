import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const CHAVE = 'token';
const nativo = Platform.OS !== 'web';

// No navegador nao existe armazenamento seguro: o token fica so na memoria
let tokenEmMemoria = null;

export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;
  if (nativo) await SecureStore.setItemAsync(CHAVE, token);
  else tokenEmMemoria = token;
  return token;
}

export async function obterToken() {
  if (nativo) return SecureStore.getItemAsync(CHAVE);
  return tokenEmMemoria;
}