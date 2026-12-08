import React, { useState } from 'react';
import * as LocalAuthentication from 'expo-local-authentication';
import {
  SafeAreaView, View, Text, TextInput, TouchableOpacity, Image,
  ScrollView, StyleSheet, Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const GREEN = '#008751';
const DARK = '#064D2B';
const GOLD = '#F4C542';
const WHITE = '#FFFFFF';

const jobsSeed = [
  { id: '1', title: 'Remote Customer Support', company: 'Global Connect Ltd', location: 'Remote / Worldwide', pay: '$500 monthly', type: 'Full-time' },
  { id: '2', title: 'Graphic Designer', company: 'Bright Media', location: 'Remote', pay: '$80 per project', type: 'Contract' },
  { id: '3', title: 'Delivery Assistant', company: 'City Logistics', location: 'Lagos, Nigeria', pay: '₦5,000 daily', type: 'Part-time' }
];

const features = [
  { icon: '💼', title: 'Jobs &', sub: 'Opportunities', page: 'jobs', color: '#EAF2FF' },
  { icon: '🔎', title: 'Services', sub: 'Finder', page: 'explore', color: '#E8F6EE' },
  { icon: '🛒', title: 'A&Z', sub: 'Market', page: 'explore', color: '#FFF3E5' },
  { icon: '🤖', title: 'AI', sub: 'Assistant', page: 'explore', color: '#F3EAFE' },
  { icon: '🎓', title: 'Learning', sub: 'Center', page: 'explore', color: '#EAF2FF' },
  { icon: '🏥', title: 'Hospitals &', sub: 'Health Help', page: 'explore', color: '#FDEAF2' },
  { icon: '🏠', title: 'Housing &', sub: 'Rentals', page: 'explore', color: '#FFF3E5' },
  { icon: '🚚', title: 'Transport &', sub: 'Delivery', page: 'explore', color: '#E8F6FE' },
  { icon: '🚨', title: 'Emergency', sub: 'Support', page: 'explore', color: '#FDECEC' }
];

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
      Alert.alert('Fingerprint error', 'Please use your username and password.');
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

  const Header = () => (
    <View style={s.header}>
      <View style={s.brandRow}>
        <View style={s.logo}>
          <Text style={s.logoM}>M</Text>
          <Text style={s.logoCoin}>🪙</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.brand}>MARKING <Text style={{ color: GOLD }}>MONEY</Text></Text>
          <Text style={s.tag}>Earn • Connect • Grow</Text>
        </View>
        <Text style={s.bell}>🔔</Text>
      </View>
      <View style={s.flag}>
        <View style={{ flex: 1, backgroundColor: GREEN }} />
        <View style={{ flex: 1, backgroundColor: WHITE }} />
        <View style={{ flex: 1, backgroundColor: GREEN }} />
      </View>
    </View>
  );

  const Nav = () => (
    <View style={s.nav}>
      {[
        ['home', '🏠', 'Home'],
        ['explore', '🔍', 'Explore'],
        ['wallet', '👛', 'Wallet'],
        ['chat', '💬', 'Chat'],
        ['profile', '👤', 'Profile']
      ].map(([p, icon, label]) => (
        <TouchableOpacity key={p} onPress={() => go(p)} style={s.navItem}>
          <Text style={{ fontSize: 19 }}>{icon}</Text>
          <Text style={[s.navText, page === p && s.navActive]}>{label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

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
      <Header />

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
      <Nav />
    </SafeAreaView>
  );
}

function Job({ job, onPress }) {
  return (
    <TouchableOpacity style={s.job} onPress={onPress}>
      <Text style={s.jobTitle}>{job.title}</Text>
      <Text style={s.company}>{job.company}</Text>
      <Text style={s.muted}>{job.location} • {job.type}</Text>
      <Text style={s.pay}>{job.pay}</Text>
      <Text style={s.apply}>View Details / Apply  →</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F8F5' },
  header: { backgroundColor: DARK, paddingHorizontal: 18, paddingTop: 12, paddingBottom: 12 },
  brandRow: { flexDirection: 'row', alignItems: 'center' },
  logo: { width: 48, height: 48, borderRadius: 15, backgroundColor: WHITE, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  logoM: { fontSize: 30, fontWeight: '900', color: GREEN },
  logoCoin: { position: 'absolute', right: -5, bottom: -4, fontSize: 18 },
  brand: { color: WHITE, fontSize: 19, fontWeight: '900', letterSpacing: 0.5 },
  tag: { color: '#E9D47A', fontSize: 11, marginTop: 3 },
  bell: { fontSize: 23, padding: 5 },
  flag: { height: 5, width: 65, flexDirection: 'row', overflow: 'hidden', borderRadius: 5, marginTop: 10 },
  loginTop: { backgroundColor: WHITE, alignItems: 'center', paddingTop: 30, paddingBottom: 18 },
  bigLogo: { width: 112, height: 112, borderRadius: 30, backgroundColor: WHITE, alignItems: 'center', justifyContent: 'center' },
  bigM: { color: GREEN, fontSize: 76, fontWeight: '900' },
  bigCoin: { position: 'absolute', right: -9, bottom: -5, fontSize: 35 },
  loginBrand: { color: DARK, fontSize: 25, fontWeight: '900', marginTop: 12 },
  loginTag: { color: GREEN, fontSize: 14, marginTop: 5, fontWeight: '700' },
  loginDescription: { color: '#68756C', marginTop: 10, fontSize: 13 },
  auth: { paddingHorizontal: 22, paddingTop: 12, paddingBottom: 24, marginTop: 0 },
  content: { padding: 16, paddingBottom: 30 },
  heading: { fontSize: 24, fontWeight: '900', color: DARK, marginBottom: 7 },
  muted: { color: '#68756C', lineHeight: 20, marginBottom: 12 },
  search: { backgroundColor: WHITE, borderRadius: 25, paddingHorizontal: 17, paddingVertical: 14, borderWidth: 1, borderColor: '#DCE8DE', fontSize: 14, marginBottom: 15 },
  hero: { backgroundColor: DARK, borderRadius: 20, padding: 18, flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  heroTitle: { color: WHITE, fontSize: 22, fontWeight: '900', lineHeight: 28 },
  heroSub: { color: '#E9EBDD', fontSize: 12, marginTop: 7, marginBottom: 13 },
  heroEmoji: { fontSize: 48, marginLeft: 5 },
  goldButton: { backgroundColor: GOLD, paddingVertical: 10, paddingHorizontal: 15, borderRadius: 22, alignSelf: 'flex-start' },
  goldButtonText: { color: '#18251B', fontWeight: '900' },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  section: { fontSize: 19, fontWeight: '900', color: DARK, marginTop: 12, marginBottom: 10 },
  seeAll: { color: GREEN, fontWeight: '800' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  feature: { width: '31.5%', minHeight: 112, borderRadius: 15, marginBottom: 10, alignItems: 'center', justifyContent: 'center', padding: 7, borderWidth: 1, borderColor: '#E5EAE6' },
  featureIcon: { fontSize: 28, marginBottom: 6 },
  featureTitle: { fontSize: 12, fontWeight: '900', color: '#18251B', textAlign: 'center' },
  featureSub: { fontSize: 11, fontWeight: '700', color: '#34443A', textAlign: 'center' },
  postBanner: { backgroundColor: GREEN, padding: 17, borderRadius: 16, marginTop: 7, marginBottom: 12 },
  bannerTitle: { color: WHITE, fontSize: 18, fontWeight: '900' },
  bannerSub: { color: WHITE, marginTop: 6, fontSize: 12 },
  bannerAction: { color: GOLD, fontWeight: '900', marginTop: 10 },
  input: { backgroundColor: WHITE, borderWidth: 1, borderColor: '#DCE5DE', borderRadius: 12, padding: 14, marginVertical: 7, fontSize: 15, color: '#18251B' },
  primary: { backgroundColor: GREEN, padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 8, marginBottom: 10 },
  primaryText: { color: WHITE, fontWeight: '900' },
  small: { fontSize: 11, color: '#7A857D', lineHeight: 17, marginTop: 12 },
  job: { backgroundColor: WHITE, padding: 15, borderRadius: 14, marginBottom: 10, borderWidth: 1, borderColor: '#E5EBE6' },
  jobTitle: { fontSize: 16, fontWeight: '900', color: DARK },
  company: { fontWeight: '700', marginTop: 4, marginBottom: 5, color: '#35443A' },
  pay: { fontWeight: '900', color: GREEN, marginTop: 7 },
  apply: { color: GREEN, fontWeight: '800', marginTop: 8 },
  nav: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: WHITE, paddingVertical: 9, borderTopWidth: 1, borderColor: '#E4EAE5' },
  navItem: { alignItems: 'center', minWidth: 52 },
  navText: { fontSize: 11, color: '#68756C', fontWeight: '700', marginTop: 3 },
  navActive: { color: GREEN, fontWeight: '900' },
  walletCard: { backgroundColor: DARK, borderRadius: 18, padding: 22, marginVertical: 15 },
  walletLabel: { color: WHITE, fontSize: 14 },
  walletAmount: { color: GOLD, fontSize: 32, fontWeight: '900', marginVertical: 12 },
  walletNote: { color: '#E6F1E8', fontSize: 11 },
  chatBox: { minHeight: 130, backgroundColor: WHITE, borderRadius: 12, padding: 10, marginBottom: 10 },
  bubble: { alignSelf: 'flex-end', backgroundColor: '#E3F4E8', padding: 10, borderRadius: 12, marginVertical: 4, maxWidth: '85%' },
  card: { backgroundColor: WHITE, padding: 16, borderRadius: 14, marginVertical: 12 },
  tileTitle: { fontWeight: '900', fontSize: 17, color: GREEN, marginBottom: 5 },
  outline: { borderWidth: 1, borderColor: GREEN, padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  outlineText: { color: GREEN, fontWeight: '900' }
});
