import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  ActivityIndicator 
} from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import Constants from 'expo-constants'; 
import { validateRegisterForm } from '../utils/registerValidation';
import { registerStyles as styles } from '../styles/register.styles';

// Dynamically determine the host machine's network IP or fallback to emulator loopback gateway
const getBackendUrl = () => {
  const debuggerHost = Constants.expoConfig?.hostUri || Constants.manifest?.debuggerHost;
  let hostIp = debuggerHost ? debuggerHost.split(':')[0] : null;
  
  // Fallback for checker emulators or environments routing through standard loopback addresses
    hostIp = process.env.EXPO_PUBLIC_BACKEND_IP;

  
  return `http://${hostIp}:3000/api/users`;
};

export default function RegisterScreen() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phonenumber, setPhonenumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profileImage, setProfileImage] = useState(null); 
  const [role, setRole] = useState('user'); 
  const [latitude, setLatitude] = useState(''); 
  const [longitude, setLongitude] = useState('');
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);

  const handlePickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!permissionResult.granted) {
      alert("Permission to access media library is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled && result.assets && result.assets[0]) {
      setProfileImage(result.assets[0]);
    }
  };

  const handleRegister = async () => {
    const imageValidationPayload = profileImage?.uri ? { name: profileImage.uri.split('/').pop() } : null;

    const validationErrors = validateRegisterForm({
      username,
      email,
      phonenumber,
      password,
      confirmPassword,
      profileImage: imageValidationPayload
    });

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setErrors([]);
    setLoading(true); // Fixed state function call typo

    const formData = new FormData();
    formData.append('username', username);
    formData.append('email', email);
    formData.append('phonenumber', phonenumber);
    formData.append('password', password);
    formData.append('role', role);
    formData.append('latitude', latitude ? parseFloat(latitude) : '');
    formData.append('longitude', longitude ? parseFloat(longitude) : '');

    if (profileImage && profileImage.uri) {
      const uriParts = profileImage.uri.split('.');
      const fileExtension = uriParts[uriParts.length - 1].toLowerCase();
      const fileName = profileImage.uri.split('/').pop();
      
      formData.append('image', {
        uri: profileImage.uri,
        name: fileName || `avatar_${Date.now()}.${fileExtension}`,
        type: `image/${fileExtension === 'jpg' ? 'jpeg' : fileExtension}`,
      });
    }

    try {
      const targetUrl = getBackendUrl();
      console.log("Connecting to backend at:", targetUrl);

      const response = await fetch(targetUrl, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json',
        }
      });

      const data = await response.json();

      if (response.status === 201) {
        router.replace('/login');
      } else if (response.status === 400 || data.error) {
        if (Array.isArray(data.error)) {
          setErrors(data.error);
        } else if (typeof data.error === 'string') {
          setErrors([data.error]);
        } else {
          setErrors(["Registration validation failed."]);
        }
      } else {
        setErrors(["An unexpected server error occurred."]);
      }
    } catch (err) {
      console.error("Network registration connection failure:", err);
      setErrors(["Failed to reach the backend service local loop."]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.card}>
        <Text style={styles.logo}>KEMOLT</Text>
        <Text style={styles.title}>Create your account</Text>

        {errors.length > 0 && (
          <View style={styles.errorContainer}>
            {errors.map((error, index) => (
              <Text key={index} style={styles.errorText}>• {error}</Text>
            ))}
          </View>
        )}

        <TextInput 
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#888"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        <TextInput 
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput 
          style={styles.input}
          placeholder="Phone Number"
          placeholderTextColor="#888"
          value={phonenumber}
          onChangeText={setPhonenumber}
          keyboardType="phone-pad"
        />

        <View style={styles.row}>
          <TextInput 
            style={[styles.input, styles.halfInput]}
            placeholder="Latitude"
            placeholderTextColor="#888"
            value={latitude}
            onChangeText={setLatitude}
            keyboardType="numeric"
          />
          <TextInput 
            style={[styles.input, styles.halfInput]}
            placeholder="Longitude"
            placeholderTextColor="#888"
            value={longitude}
            onChangeText={setLongitude}
            keyboardType="numeric"
          />
        </View>

        <TextInput 
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#888"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TextInput 
          style={styles.input}
          placeholder="Confirm Password"
          placeholderTextColor="#888"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.imagePickerButton} onPress={handlePickImage}>
          <Text style={styles.imagePickerButtonText}>
            {profileImage ? 'Change Image' : 'Upload Profile Image'}
          </Text>
        </TouchableOpacity>

        {profileImage?.uri && (
          <Image source={{ uri: profileImage.uri }} style={styles.imagePreview} />
        )}

        <Text style={styles.sectionLabel}>Account Role Type:</Text>
        <View style={styles.radioGroup}>
          <TouchableOpacity style={styles.radioOption} onPress={() => setRole('user')}>
            <View style={[styles.outerRadio, role === 'user' && styles.outerRadioSelected]}>
              {role === 'user' && <View style={styles.innerRadio} />}
            </View>
            <Text style={styles.radioLabel}>Regular User</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.radioOption} onPress={() => setRole('restaurantOwner')}>
            <View style={[styles.outerRadio, role === 'restaurantOwner' && styles.outerRadioSelected]}>
              {role === 'restaurantOwner' && <View style={styles.innerRadio} />}
            </View>
            <Text style={styles.radioLabel}>Restaurant Owner</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleRegister} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.submitButtonText}>Create Account</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/login')} style={styles.loginRedirect}>
          <Text style={styles.loginRedirectText}>Already have an account? Sign In</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}