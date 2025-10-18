
import React from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Image, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';

export default function LoginScreen() {
  const handleLogin = () => {
    // API call to handle login
  };

  const handleCreateAccount = () => {
    // API call to handle account creation
  };

  const handleForgotPassword = () => {
    // API call to handle forgot password
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#46D2E7', '#005BEA']}
        style={styles.background}
      >
        <View style={styles.header}>
            <View style={styles.logoContainer}>
                <Image source={require('@/assets/images/DOT.png')} style={styles.logo} />
            </View>
        </View>
        <View style={styles.inputSection}>
            <View style={styles.inputContainer}>
              <Feather name="user" size={20} color="white" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="Hospital ID"
                placeholderTextColor="white"
              />
            </View>
            <View style={styles.inputContainer}>
              <Feather name="lock" size={20} color="white" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="white"
                secureTextEntry
              />
            </View>
        </View>
        <View style={styles.footer}>
            <TouchableOpacity onPress={handleForgotPassword}>
              <Text style={styles.forgotPassword}>Forgot Password?</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleLogin}>
              <LinearGradient
                colors={['#28A4F6', '#005BEA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.loginButton}
              >
                <Text style={styles.loginButtonText}>Login</Text>
              </LinearGradient>
            </TouchableOpacity>
            <Text style={styles.orText}>or</Text>
            <TouchableOpacity onPress={handleCreateAccount}>
              <LinearGradient
                colors={['#28A4F6', '#005BEA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.createAccountButton}
              >
                <Text style={styles.createAccountButtonText}>Create an account</Text>
              </LinearGradient>
            </TouchableOpacity>
        </View>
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
        justifyContent: 'space-between',
    },
    header:{
        alignItems: 'center',
        justifyContent: 'center',
        flex: 0.8,
    },
    logoContainer: {
        backgroundColor: 'white',
        borderRadius: 40,
        padding: 10,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    logo: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
    },
    inputSection: {
        flex: 0.5,
        justifyContent: 'center',
        paddingHorizontal: 40,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'white',
        borderRadius: 25,
        marginBottom: 20,
        paddingHorizontal: 15,
    },
    icon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        height: 50,
        color: 'white',
    },
    footer: {
        backgroundColor: 'white',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingVertical: 30,
        paddingHorizontal: 40,
    },
    forgotPassword: {
        textAlign: 'center',
        color: '#005BEA',
        marginBottom: 20,
    },
    loginButton: {
        paddingVertical: 15,
        borderRadius: 25,
        alignItems: 'center',
        marginBottom: 10,
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    loginButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    orText: {
        textAlign: 'center',
        marginBottom: 10,
        color: 'gray',
    },
    createAccountButton: {
        paddingVertical: 15,
        borderRadius: 25,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    createAccountButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
