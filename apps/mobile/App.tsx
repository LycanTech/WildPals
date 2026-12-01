import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CardsScreen from './src/screens/CardsScreen';
import FactsScreen from './src/screens/FactsScreen';
import QuizScreen from './src/screens/QuizScreen';

export type RootStackParamList = {
  Cards: undefined;
  Facts: { animalId: string };
  Quiz: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Cards">
        <Stack.Screen name="Cards" component={CardsScreen} options={{ title: 'Wild Pals' }} />
        <Stack.Screen name="Facts" component={FactsScreen} options={{ title: 'Animal Facts' }} />
        <Stack.Screen name="Quiz" component={QuizScreen} options={{ title: 'Animal Quiz' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
