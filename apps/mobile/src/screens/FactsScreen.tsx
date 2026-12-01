import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ANIMALS } from '../data/animals';
import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Facts'>;

export default function FactsScreen({ route }: Props) {
  const animal = ANIMALS.find((a) => a.id === route.params.animalId);
  const [showSound, setShowSound] = useState(false);

  if (!animal) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Animal not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{animal.emoji}</Text>
      <Text style={styles.name}>{animal.name}</Text>
      <Text style={styles.habitat}>🏠 Lives in the {animal.habitat}</Text>
      <Text style={styles.fact}>{animal.fact}</Text>
      <TouchableOpacity style={styles.soundButton} onPress={() => setShowSound(true)}>
        <Text style={styles.soundButtonText}>🔊 Hear the sound</Text>
      </TouchableOpacity>
      {showSound ? <Text style={styles.sound}>{animal.sound}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F0', alignItems: 'center', padding: 24 },
  emoji: { fontSize: 120, marginTop: 24 },
  name: { fontSize: 36, fontWeight: '800', marginTop: 8 },
  habitat: { fontSize: 18, color: '#666', marginTop: 8 },
  fact: { fontSize: 20, textAlign: 'center', marginTop: 24, lineHeight: 28 },
  soundButton: { backgroundColor: '#2EC4B6', borderRadius: 16, padding: 16, marginTop: 32 },
  soundButtonText: { fontSize: 18, fontWeight: '700', color: '#fff' },
  sound: { fontSize: 40, fontWeight: '800', marginTop: 24 },
  title: { fontSize: 24, fontWeight: '700', marginTop: 40 },
});
