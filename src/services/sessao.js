import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE = 'token';
const nativo = Platform.OS !== 'web';

export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;
  if (nativo) await SecureStore.setItemAsync(CHAVE, token);
  else await AsyncStorage.setItem(CHAVE, token);
  return token;
}

export async function obterToken() {
  if (nativo) return SecureStore.getItemAsync(CHAVE);
  return AsyncStorage.getItem(CHAVE);
}