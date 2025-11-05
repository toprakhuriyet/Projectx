import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const concepts = [
  {
    id: 1,
    title: 'AI Video Generator',
    description: 'Create cinematic clips with AI',
    icon: 'videocam',
    gradient: ['#667eea', '#764ba2'],
    screen: 'AIVideoGenerator',
  },
  {
    id: 2,
    title: 'Video from Image',
    description: 'Turn photos into animated videos',
    icon: 'image',
    gradient: ['#f093fb', '#f5576c'],
    screen: 'VideoFromImage',
  },
  {
    id: 3,
    title: 'Image from Text',
    description: 'Generate images from descriptions',
    icon: 'text',
    gradient: ['#4facfe', '#00f2fe'],
    screen: 'ImageFromText',
  },
  {
    id: 4,
    title: 'Future Baby Generator',
    description: 'See your future baby with AI',
    icon: 'happy',
    gradient: ['#fa709a', '#fee140'],
    screen: 'FutureBabyGenerator',
  },
  {
    id: 5,
    title: 'Animate Memories',
    description: 'Bring your photos to life',
    icon: 'heart',
    gradient: ['#30cfd0', '#330867'],
    screen: 'AnimateMemories',
  },
  {
    id: 6,
    title: 'Christmas Character',
    description: 'Transform into Santa or Elf',
    icon: 'snow',
    gradient: ['#eb3349', '#f45c43'],
    screen: 'ChristmasCharacter',
  },
  {
    id: 7,
    title: 'Christmas Card Creator',
    description: 'Create animated holiday cards',
    icon: 'gift',
    gradient: ['#56ab2f', '#a8e063'],
    screen: 'ChristmasCard',
  },
  {
    id: 8,
    title: 'Christmas Story Creator',
    description: 'Generate holiday story videos',
    icon: 'book',
    gradient: ['#ff0844', '#ffb199'],
    screen: 'ChristmasStory',
  },
];

export default function HomeScreen({ navigation }) {
  const renderConceptCard = (concept) => (
    <TouchableOpacity
      key={concept.id}
      onPress={() => navigation.navigate(concept.screen)}
      style={styles.cardContainer}
    >
      <LinearGradient
        colors={concept.gradient}
        style={styles.card}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.iconContainer}>
          <Ionicons name={concept.icon} size={40} color="#fff" />
        </View>
        <Text style={styles.cardTitle}>{concept.title}</Text>
        <Text style={styles.cardDescription}>{concept.description}</Text>
        <View style={styles.arrowContainer}>
          <Ionicons name="arrow-forward" size={24} color="#fff" />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0f0c29', '#302b63', '#24243e']}
        style={styles.background}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>AI Creator Hub</Text>
            <Text style={styles.headerSubtitle}>
              Choose your creative adventure
            </Text>
          </View>

          <View style={styles.conceptsContainer}>
            {concepts.map((concept) => renderConceptCard(concept))}
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Powered by Advanced AI Technology
            </Text>
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 30,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#a0a0a0',
    textAlign: 'center',
  },
  conceptsContainer: {
    paddingHorizontal: 20,
  },
  cardContainer: {
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  card: {
    padding: 24,
    minHeight: 160,
    justifyContent: 'space-between',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 12,
  },
  arrowContainer: {
    alignSelf: 'flex-end',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    marginTop: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});
