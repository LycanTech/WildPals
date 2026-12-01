import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ANIMALS } from '../data/animals';
import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Cards'>;

export default function CardsScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wild Pals</Text>
      <Text style={styles.subtitle}>Tap an animal to learn about it!</Text>
      <FlatList
        data={ANIMALS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Facts', { animalId: item.id })}
          >
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity style={styles.quizButton} onPress={() => navigation.navigate('Quiz')}>
        <Text style={styles.quizButtonText}>🎮 Play the Quiz</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F0', padding: 16 },
  title: { fontSize: 32, fontWeight: '800', textAlign: 'center', marginTop: 8 },
  subtitle: { fontSize: 16, textAlign: 'center', color: '#666', marginBottom: 16 },
  card: { flex: 1, backgroundColor: '#fff', borderRadius: 20, padding: 20, alignItems: 'center', margin: 6, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, elevation: 2 },
  emoji: { fontSize: 56 },
  name: { fontSize: 20, fontWeight: '700', marginTop: 8 },
  quizButton: { backgroundColor: '#FF9F1C', borderRadius: 16, padding: 16, alignItems: 'center', marginTop: 8 },
  quizButtonText: { fontSize: 18, fontWeight: '700', color: '#fff' },
});
