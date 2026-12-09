import React, { useState } from 'react';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import * as LocalAuthentication from 'expo-local-authentication';
import {
  SafeAreaView, View, Text, TextInput, TouchableOpacity, Image,
  ScrollView, StyleSheet, Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { GREEN, DARK, GOLD, WHITE } from './src/constants/colors';
import { jobsSeed } from './src/data/jobs';
import { features } from './src/data/features';
import appStyles from './src/styles/appStyles';
import Job from './src/components/Job';
import Header from './src/components/Header';
import Navigation from './src/components/Navigation';

const s = appStyles;

export default function App() {
  const [page, setPage] = useState('home');
  const [signedIn, setSignedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [jobs, setJobs] = useState(jobsSeed);
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);
  const [search, setSearch] = useState('');

  const go = (p) => setPage(p);

  const login = () => {
    if (!username.trim() || !password.trim()) {
      return Alert.alert('Missing details', 'Enter your username and password.');
    }
    setSignedIn(true);
    setPage('home');
  };

  const createAccount = () => {
    if (!username.trim() || !password.trim()) {
      return Alert.alert('Missing details', 'Enter your username/email and password.');
    }
    if (password.length < 6) {
      return Alert.alert('Password too short', 'Use at least 6 characters.');
    }
    setSignedIn(true);
    setPage('home');
    Alert.alert('Account created', 'Welcome to MARKING MONEY!');
  };

  const loginWithFingerprint = async () => {
    try {
      const available = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();

      if (!available || !enrolled) {
        return Alert.alert('Fingerprint unavailable',
          'Set up fingerprint in phone settings, or use your username and password.');
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Unlock MARKING MONEY',
        cancelLabel: 'Cancel',
        disableDeviceFallback: true
      });

      if (result.success) {
        setSignedIn(true);
        setPage('home');
      }
    } catch (error) {
      Alert.alert(
        'Fingerprint error',
        String(error?.message || error || 'Unknown fingerprint error')
      );
    }
  };

  const postJob = () => {
    if (!title.trim() || !company.trim()) {
      return Alert.alert('Missing details', 'Enter the job title and your name or company.');
    }
    setJobs([
      { id: String(Date.now()), title, company, location: 'Location to be confirmed', pay: 'Discuss with poster', type: 'New listing' },
      ...jobs
    ]);
    setTitle('');
    setCompany('');
    setPage('jobs');
    Alert.alert('Listing added', 'This listing is saved on this device only for now.');
  };

  const sendMessage = () => {
    if (!message.trim()) return;
    setChat([...chat, { text: message }]);
    setMessage('');
  };

  if (!signedIn) {
    return (
      <SafeAreaView style={s.container}>
        <StatusBar style="light" />
        <View style={s.loginTop}>
          <View style={s.bigLogo}>
  <Image source={require('./assets/icon.png')} style={{ width: 100, height: 100, borderRadius: 24 }} resizeMode="contain" />
</View>
          <Text style={s.loginBrand}>MARKING MONEY</Text>
          <Text style={s.loginTag}>Earn • Connect • Grow</Text>
          <Text style={s.loginDescription}>Your Global Jobs & Services Marketplace</Text>
        </View>
        <View style={s.auth}>
          <Text style={s.heading}>Welcome 👋</Text>
          <Text style={s.muted}>Sign in to find work or hire people worldwide.</Text>
          <TextInput
            style={s.input}
            placeholder="Username or email"
            placeholderTextColor="#89948D"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#DCE5DE', borderRadius: 12, backgroundColor: WHITE, marginVertical: 7 }}>
            <TextInput
              style={[s.input, { flex: 1, borderWidth: 0, marginVertical: 0 }]}
              placeholder="Password"
              placeholderTextColor="#89948D"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{ padding: 14 }}>
              <Text style={{ color: GREEN, fontWeight: '700' }}>{showPassword ? 'Hide' : 'Show'}</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={s.primary} onPress={login}>
            <Text style={s.primaryText}>Login / Sign up</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.primary} onPress={loginWithFingerprint}>
            <Text style={s.primaryText}>🔐 Login with Fingerprint</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={createAccount}
            style={{ alignItems: 'center', padding: 14, marginTop: 8, borderWidth: 1, borderColor: GREEN, borderRadius: 12 }}
          >
            <Text style={{ color: GREEN, fontWeight: '900' }}>Create Account</Text>
          </TouchableOpacity>
          <Text style={s.small}>Demo login only. Secure online accounts will need a backend.</Text>
          <Text style={{ textAlign: 'center', color: DARK, fontWeight: '900', marginTop: 18, fontSize: 13 }}>
            A&Z SERVICES AFRICAN
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.container}>
      <StatusBar style="light" />
      <Header styles={s} />

      <ScrollView contentContainerStyle={s.content}>

        {page === 'home' && <>
          <TextInput
            style={s.search}
            placeholder="🔎  Search jobs, services or products..."
            placeholderTextColor="#7A857D"
            value={search}
            onChangeText={setSearch}
          />

          <View style={s.hero}>
            <View style={{ flex: 1 }}>
              <Text style={s.heroTitle}>Find Jobs, Buy & Sell, Get Services!</Text>
              <Text style={s.heroSub}>Opportunities are waiting for you.</Text>
              <TouchableOpacity style={s.goldButton} onPress={() => go('jobs')}>
                <Text style={s.goldButtonText}>Start Now  →</Text>
              </TouchableOpacity>
            </View>
            <Text style={s.heroEmoji}>🌍💼</Text>
          </View>

          <View style={s.sectionRow}>
            <Text style={s.section}>Explore Services</Text>
            <Text style={s.seeAll} onPress={() => go('explore')}>See all</Text>
          </View>

          <View style={s.grid}>
            {features.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[s.feature, { backgroundColor: item.color }]}
                onPress={() => go(item.page)}
              >
                <Text style={s.featureIcon}>{item.icon}</Text>
                <Text style={s.featureTitle}>{item.title}</Text>
                <Text style={s.featureSub}>{item.sub}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={s.postBanner} onPress={() => go('post')}>
            <Text style={s.bannerTitle}>👑  Your Success, Our Priority</Text>
            <Text style={s.bannerSub}>Post a job or promote your service today.</Text>
            <Text style={s.bannerAction}>Post a listing  →</Text>
          </TouchableOpacity>

          <View style={{ alignItems: 'center', marginVertical: 16 }}>
            <BannerAd
              unitId={TestIds.BANNER}
              size={BannerAdSize.BANNER}
            />
          </View>

          <Text style={s.section}>Latest Opportunities</Text>
          {jobs.slice(0, 3).map(j => (
            <Job key={j.id} job={j} onPress={() =>
              Alert.alert(j.title, `${j.company}\n${j.location}\n${j.pay}`)
            } />
          ))}
        </>}

        {page === 'jobs' && <>
          <Text style={s.heading}>Jobs & Opportunities</Text>
          <Text style={s.muted}>Find work from companies and individuals.</Text>
          <TouchableOpacity style={s.primary} onPress={() => go('post')}>
            <Text style={s.primaryText}>＋ Post a Job</Text>
          </TouchableOpacity>
          {jobs.map(j => (
            <Job key={j.id} job={j} onPress={() =>
              Alert.alert(j.title, `${j.company}\n${j.location}\n${j.pay}\n\nOnline applications will be added with the backend.`)
            } />
          ))}
        </>}

        {page === 'post' && <>
          <Text style={s.heading}>Post a Job or Service</Text>
          <Text style={s.muted}>Advertise work you need done or promote your service.</Text>
          <TextInput style={s.input} placeholder="Job / service title" value={title} onChangeText={setTitle} />
          <TextInput style={s.input} placeholder="Company or your name" value={company} onChangeText={setCompany} />
          <TouchableOpacity style={s.primary} onPress={postJob}>
            <Text style={s.primaryText}>Publish Listing</Text>
          </TouchableOpacity>
          <Text style={s.small}>Listings are currently stored on this device only.</Text>
        </>}

        {page === 'explore' && <>
          <Text style={s.heading}>Explore MARKING MONEY</Text>
          <Text style={s.muted}>Discover jobs, services, learning and more.</Text>
          <View style={s.grid}>
            {features.map((item, index) => (
              <TouchableOpacity key={index} style={[s.feature, { backgroundColor: item.color }]}
                onPress={() => item.page === 'jobs' ? go('jobs') : Alert.alert(item.title + ' ' + item.sub, 'This section will be developed next.')}>
                <Text style={s.featureIcon}>{item.icon}</Text>
                <Text style={s.featureTitle}>{item.title}</Text>
                <Text style={s.featureSub}>{item.sub}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>}

        {page === 'wallet' && <>
          <Text style={s.heading}>My Wallet 👛</Text>
          <View style={s.walletCard}>
            <Text style={s.walletLabel}>Available Balance</Text>
            <Text style={s.walletAmount}>₦ 0.00</Text>
            <Text style={s.walletNote}>Wallet preview — payments are not connected yet.</Text>
          </View>
          <Text style={s.section}>Transactions</Text>
          <Text style={s.muted}>Your payment history will appear here after secure payment setup.</Text>
        </>}

        {page === 'chat' && <>
          <Text style={s.heading}>Messages 💬</Text>
          <Text style={s.muted}>Chat preview. Real private messaging needs a secure backend.</Text>
          <View style={s.chatBox}>
            {chat.map((m, i) => <View key={i} style={s.bubble}><Text>{m.text}</Text></View>)}
          </View>
          <TextInput style={s.input} placeholder="Type a message..." value={message} onChangeText={setMessage} />
          <TouchableOpacity style={s.primary} onPress={sendMessage}>
            <Text style={s.primaryText}>Send Message</Text>
          </TouchableOpacity>
        </>}

        {page === 'profile' && <>
          <Text style={s.heading}>My Account 👤</Text>
          <View style={s.card}>
            <Text style={s.tileTitle}>Welcome, {username}</Text>
            <Text style={s.muted}>Your profile, applications and listings will appear here.</Text>
          </View>
          <TouchableOpacity style={s.outline} onPress={() => {
            setSignedIn(false); setPassword(''); setPage('home');
          }}>
            <Text style={s.outlineText}>Log Out</Text>
          </TouchableOpacity>
        </>}

      </ScrollView>
      <Navigation page={page} go={go} styles={s} />
    </SafeAreaView>
  );
}


