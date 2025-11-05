import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

export default function FutureBabyGeneratorScreen() {
  const [parent1Image, setParent1Image] = useState(null);
  const [parent2Image, setParent2Image] = useState(null);
  const [babyGender, setBabyGender] = useState(null);

  const pickImage = async (parentNumber) => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please allow access to your photos');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      if (parentNumber === 1) {
        setParent1Image(result.assets[0]);
      } else {
        setParent2Image(result.assets[0]);
      }
    }
  };

  const handleGenerate = () => {
    if (!parent1Image || !parent2Image) {
      Alert.alert('Missing photos', 'Please upload both parent photos');
      return;
    }
    console.log('Generating baby with:', { parent1Image, parent2Image, babyGender });
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#fa709a', '#fee140']}
        style={styles.header}
      >
        <Ionicons name="happy" size={60} color="#fff" />
        <Text style={styles.headerTitle}>Future Baby Generator</Text>
        <Text style={styles.headerSubtitle}>
          See your future baby with AI magic
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Upload Parent Photos</Text>

        <View style={styles.parentsContainer}>
          <View style={styles.parentBox}>
            <Text style={styles.parentLabel}>Parent 1</Text>
            <TouchableOpacity
              style={styles.photoUpload}
              onPress={() => pickImage(1)}
            >
              {parent1Image ? (
                <Image source={{ uri: parent1Image.uri }} style={styles.uploadedImage} />
              ) : (
                <>
                  <Ionicons name="person-add" size={40} color="#fa709a" />
                  <Text style={styles.uploadText}>Add Photo</Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.plusIcon}>
            <Ionicons name="add-circle" size={40} color="#fa709a" />
          </View>

          <View style={styles.parentBox}>
            <Text style={styles.parentLabel}>Parent 2</Text>
            <TouchableOpacity
              style={styles.photoUpload}
              onPress={() => pickImage(2)}
            >
              {parent2Image ? (
                <Image source={{ uri: parent2Image.uri }} style={styles.uploadedImage} />
              ) : (
                <>
                  <Ionicons name="person-add" size={40} color="#fa709a" />
                  <Text style={styles.uploadText}>Add Photo</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Preferred Gender (Optional)</Text>
        <View style={styles.genderContainer}>
          <TouchableOpacity
            style={[
              styles.genderButton,
              babyGender === 'boy' && styles.genderButtonSelected,
            ]}
            onPress={() => setBabyGender('boy')}
          >
            <Ionicons
              name="male"
              size={32}
              color={babyGender === 'boy' ? '#4facfe' : '#999'}
            />
            <Text
              style={[
                styles.genderText,
                babyGender === 'boy' && styles.genderTextSelected,
              ]}
            >
              Boy
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.genderButton,
              babyGender === 'girl' && styles.genderButtonSelected,
            ]}
            onPress={() => setBabyGender('girl')}
          >
            <Ionicons
              name="female"
              size={32}
              color={babyGender === 'girl' ? '#f093fb' : '#999'}
            />
            <Text
              style={[
                styles.genderText,
                babyGender === 'girl' && styles.genderTextSelected,
              ]}
            >
              Girl
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.genderButton,
              babyGender === 'surprise' && styles.genderButtonSelected,
            ]}
            onPress={() => setBabyGender('surprise')}
          >
            <Ionicons
              name="help-circle"
              size={32}
              color={babyGender === 'surprise' ? '#fa709a' : '#999'}
            />
            <Text
              style={[
                styles.genderText,
                babyGender === 'surprise' && styles.genderTextSelected,
              ]}
            >
              Surprise
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.generateButton}
          onPress={handleGenerate}
        >
          <LinearGradient
            colors={['#fa709a', '#fee140']}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="heart" size={24} color="#fff" />
            <Text style={styles.buttonText}>Generate Baby</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={24} color="#fa709a" />
          <Text style={styles.infoText}>
            Upload clear, front-facing photos for best results
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    padding: 40,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 8,
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    marginTop: 20,
  },
  parentsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  parentBox: {
    flex: 1,
  },
  parentLabel: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
  photoUpload: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fa709a',
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
  },
  uploadText: {
    color: '#fa709a',
    fontSize: 14,
    marginTop: 8,
  },
  plusIcon: {
    marginHorizontal: 16,
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  genderButton: {
    flex: 1,
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  genderButtonSelected: {
    borderColor: '#fa709a',
    backgroundColor: '#1e2a4a',
  },
  genderText: {
    color: '#999',
    fontSize: 14,
    marginTop: 8,
    fontWeight: 'bold',
  },
  genderTextSelected: {
    color: '#fa709a',
  },
  generateButton: {
    marginTop: 32,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#fa709a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonGradient: {
    flexDirection: 'row',
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#fa709a',
  },
  infoText: {
    color: '#999',
    fontSize: 13,
    marginLeft: 12,
    flex: 1,
  },
});
