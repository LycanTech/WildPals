import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ANIMALS, type Animal } from '../data/animals';

function pickQuestion(): { animal: Animal; options: Animal[] } {
  const shuffled = [...ANIMALS].sort(() => Math.random() - 0.5);
  const options = shuffled.slice(0, 3);
  const animal = options[Math.floor(Math.random() * options.length)];
  return { animal, options };
}

export default function QuizScreen() {
  const [question, setQuestion] = useState(pickQuestion);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [rounds, setRounds] = useState(0);

  const answer = (id: string) => {
    if (picked) return;
    setPicked(id);
    setRounds((r) => r + 1);
    if (id === question.animal.id) setScore((s) => s + 1);
  };

  const next = () => {
    setQuestion(pickQuestion());
    setPicked(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Which animal says…?</Text>
      <Text style={styles.sound}>{question.animal.sound}</Text>
      <Text style={styles.score}>Score: {score} / {rounds}</Text>
      {question.options.map((option) => {
        const isAnswer = option.id === question.animal.id;
        const isPicked = option.id === picked;
        return (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.option,
              picked && isAnswer ? styles.correct : null,
              picked && isPicked && !isAnswer ? styles.wrong : null,
            ]}
            onPress={() => answer(option.id)}
          >
            <Text style={styles.optionText}>{option.emoji} {option.name}</Text>
          </TouchableOpacity>
        );
      })}
      {picked ? (
        <TouchableOpacity style={styles.nextButton} onPress={next}>
          <Text style={styles.nextButtonText}>Next question →</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F0', padding: 24 },
  title: { fontSize: 26, fontWeight: '800', textAlign: 'center', marginTop: 16 },
  sound: { fontSize: 48, fontWeight: '800', textAlign: 'center', marginVertical: 24 },
  score: { fontSize: 18, textAlign: 'center', color: '#666', marginBottom: 16 },
  option: { backgroundColor: '#fff', borderRadius: 16, padding: 18, marginBottom: 12, alignItems: 'center' },
  optionText: { fontSize: 22, fontWeight: '700' },
  correct: { backgroundColor: '#B7E4C7' },
  wrong: { backgroundColor: '#FFC9C9' },
  nextButton: { backgroundColor: '#FF9F1C', borderRadius: 16, padding: 16, alignItems: 'center', marginTop: 8 },
  nextButtonText: { fontSize: 18, fontWeight: '700', color: '#fff' },
});
