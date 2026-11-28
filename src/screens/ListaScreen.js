import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { listarProdutos } from '../api';
import { useFavoritos } from '../context/FavoritosContext';

export default function ListaScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const { favoritos, alternarFavorito } = useFavoritos();

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      setProdutos(await listarProdutos());
    } catch (e) {
      setErro('Não foi possível carregar os produtos. Verifique sua conexão com a internet.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator />
        <Text>Carregando...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={styles.erro}>{erro}</Text>
        <Pressable onPress={carregar}>
          <Text style={styles.link}>Tentar novamente</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={produtos}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <Pressable
          style={styles.item}
          onPress={() => navigation.navigate('Detalhe', { produtoId: item.id })}
        >
          <Text style={styles.titulo}>{item.title}</Text>
          <Text>R$ {item.price}</Text>
          <Pressable onPress={() => alternarFavorito(item.id)}>
            <Text>{favoritos.includes(item.id) ? '★ Favorito' : '☆ Favoritar'}</Text>
          </Pressable>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  titulo: { fontSize: 16, fontWeight: 'bold' },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  erro: { textAlign: 'center', marginBottom: 12 },
  link: { color: '#0066cc', fontWeight: 'bold' },
});