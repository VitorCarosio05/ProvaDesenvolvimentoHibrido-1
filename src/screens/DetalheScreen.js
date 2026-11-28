import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { buscarProduto } from '../api';
import { INTERVALO_ATUALIZACAO } from '../config';
import { listarAvaliacoes } from '../services/avaliacoes';

export default function DetalheScreen({ route }) {
  const { produtoId } = route.params;
  const [produto, setProduto] = useState(null);
  const [avaliacoes, setAvaliacoes] = useState([]);

  useEffect(() => {
  let ativo = true;
  const carregar = () =>
    buscarProduto(produtoId).then((p) => ativo && setProduto(p)).catch(() => {});

  carregar();
  listarAvaliacoes(produtoId).then((a) => ativo && setAvaliacoes(a)).catch(() => {});
  const timer = setInterval(carregar, INTERVALO_ATUALIZACAO);

  return () => {
    ativo = false;
    clearInterval(timer);
  };
}, [produtoId]);

  if (!produto) return <ActivityIndicator style={styles.container} />;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{produto.title}</Text>
      <Text>{produto.description}</Text>
      <Text>R$ {produto.price}</Text>

      <Text style={styles.subtitulo}>Avaliações</Text>
      {avaliacoes.length === 0 && <Text>Nenhuma avaliação ainda.</Text>}
      {avaliacoes.map((a) => (
        <Text key={a.id}>{'★'.repeat(a.nota)} {a.comentario}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  titulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  subtitulo: { fontSize: 16, fontWeight: 'bold', marginTop: 16, marginBottom: 4 },
});
