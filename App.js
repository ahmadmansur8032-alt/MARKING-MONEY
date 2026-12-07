import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const GREEN = '#008751';
const GOLD = '#F4C542';
const jobsSeed = [
  { id: '1', title: 'Remote Customer Support', company: 'Global Connect Ltd', location: 'Remote / Worldwide', pay: '$500 monthly', type: 'Full-time' },
  { id: '2', title: 'Graphic Designer', company: 'Bright Media', location: 'Remote', pay: '$80 per project', type: 'Contract' },
  { id: '3', title: 'Delivery Assistant', company: 'City Logistics', location: 'Lagos, Nigeria', pay: '₦5,000 daily', type: 'Part-time' }
];

export default function App() {
  const [page, setPage] = useState('home');
  const [signedIn, setSignedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [jobs, setJobs] = useState(jobsSeed);
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);

  const go = (p) => setPage(p);
  const login = () => {
    if (!username.trim() || !password.trim()) return Alert.alert('Fill in all fields', 'Enter username and password.');
    setSignedIn(true); setPage('home');
  };
  const postJob = () => {
    if (!title.trim() || !company.trim()) return Alert.alert('Missing details', 'Enter job title and employer / your name.');
    setJobs([{ id: String(Date.now()), title, company, location: 'Location to be confirmed', pay: 'Discuss with poster', type: 'Posted job' }, ...jobs]);
    setTitle(''); setCompany(''); setPage('jobs');
    Alert.alert('Job posted', 'Your listing has been added on this device. Connect a backend to publish it online.');
  };
  const sendMessage = () => {
    if (!message.trim()) return;
    setChat([...chat, { text: message, mine: true }]); setMessage('');
  };
  const Nav = () => <View style={s.nav}>
    {['home','jobs','post','chat','profile'].map(p => <TouchableOpacity key={p} onPress={() => go(p)} style={s.navItem}>
      <Text style={[s.navText, page === p && s.active]}>{({home:'Home',jobs:'Jobs',post:'Post',chat:'Chat',profile:'Account'})[p]}</Text>
    </TouchableOpacity>)}
  </View>;
  const Header = () => <View style={s.header}><View style={s.flag}><View style={{flex:1,backgroundColor:GREEN}}/><View style={{flex:1,backgroundColor:'#fff'}}/><View style={{flex:1,backgroundColor:GREEN}}/></View><Text style={s.brand}>MARKING MONEY 💰</Text><Text style={s.tag}>Work worldwide. Get paid fairly.</Text></View>;

  if (!signedIn) return <SafeAreaView style={s.container}><StatusBar style="dark"/><Header/><View style={s.auth}>
    <Text style={s.heading}>Welcome</Text><Text style={s.muted}>Sign in to find work or hire people.</Text>
    <TextInput style={s.input} placeholder="Username or email" value={username} onChangeText={setUsername} autoCapitalize="none"/>
    <TextInput style={s.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry/>
    <TouchableOpacity style={s.primary} onPress={login}><Text style={s.primaryText}>Login / Sign up (demo)</Text></TouchableOpacity>
    <Text style={s.small}>Demo mode only: authentication is not yet connected to a secure server.</Text>
  </View></SafeAreaView>;

  return <SafeAreaView style={s.container}><StatusBar style="dark"/><Header/>
    <ScrollView contentContainerStyle={s.content}>
      {page === 'home' && <>
        <Text style={s.heading}>Find work. Find workers.</Text>
        <Text style={s.muted}>A worldwide marketplace for jobs, services and independent workers.</Text>
        <View style={s.tiles}>
          <TouchableOpacity style={s.tile} onPress={() => go('jobs')}><Text style={s.tileTitle}>Find a job</Text><Text>Browse opportunities</Text></TouchableOpacity>
          <TouchableOpacity style={s.tile} onPress={() => go('post')}><Text style={s.tileTitle}>Post a job</Text><Text>Hire workers or promote your service</Text></TouchableOpacity>
        </View>
        <Text style={s.section}>Latest opportunities</Text>
        {jobs.slice(0,3).map(j => <Job key={j.id} job={j} onPress={() => Alert.alert(j.title, `${j.company}\n${j.location}\n${j.pay}`)}/>)}
      </>}
      {page === 'jobs' && <><Text style={s.heading}>Jobs & Opportunities</Text><Text style={s.muted}>Browse jobs from companies and individuals.</Text>{jobs.map(j => <Job key={j.id} job={j} onPress={() => Alert.alert(j.title, `${j.company}\n${j.location}\n${j.pay}\n\nConnect backend to apply and track applications.`)}/>)}</>}
      {page === 'post' && <><Text style={s.heading}>Post a job or service</Text><Text style={s.muted}>Individuals and companies can advertise work they need done, or promote their own services.</Text>
        <TextInput style={s.input} placeholder="Job / service title" value={title} onChangeText={setTitle}/>
        <TextInput style={s.input} placeholder="Company or your name" value={company} onChangeText={setCompany}/>
        <TouchableOpacity style={s.primary} onPress={postJob}><Text style={s.primaryText}>Publish listing</Text></TouchableOpacity>
        <Text style={s.small}>This starter stores posts locally. Online publishing needs a database and moderation.</Text>
      </>}
      {page === 'chat' && <><Text style={s.heading}>Messages</Text><Text style={s.muted}>Chat preview. Real-time private messaging needs a secure backend.</Text>
        <View style={s.chatBox}>{chat.map((m,i)=><View key={i} style={s.bubble}><Text>{m.text}</Text></View>)}</View>
        <TextInput style={s.input} placeholder="Type a message..." value={message} onChangeText={setMessage}/>
        <TouchableOpacity style={s.primary} onPress={sendMessage}><Text style={s.primaryText}>Send</Text></TouchableOpacity>
      </>}
      {page === 'profile' && <><Text style={s.heading}>Account</Text><Text style={s.muted}>Signed in as {username}</Text>
        <View style={s.card}><Text style={s.tileTitle}>Your account</Text><Text>Profile, applications, posted jobs and payment history will appear here after backend setup.</Text></View>
        <TouchableOpacity style={s.outline} onPress={() => {setSignedIn(false);setPassword('');setPage('home');}}><Text style={s.outlineText}>Log out</Text></TouchableOpacity>
      </>}
    </ScrollView><Nav/>
  </SafeAreaView>;
}

function Job({job,onPress}) {
  return <TouchableOpacity style={s.job} onPress={onPress}>
    <Text style={s.jobTitle}>{job.title}</Text><Text style={s.company}>{job.company}</Text>
    <Text style={s.muted}>{job.location} • {job.type}</Text><Text style={s.pay}>{job.pay}</Text>
    <Text style={s.apply}>View details / Apply →</Text>
  </TouchableOpacity>;
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:'#F6F8F6'}, header:{backgroundColor:'#fff',paddingTop:12,paddingBottom:14,alignItems:'center',borderBottomWidth:1,borderColor:'#e6ece7'},
  flag:{height:8,width:74,flexDirection:'row',overflow:'hidden',borderRadius:4,marginBottom:8}, brand:{fontSize:21,fontWeight:'900',color:GREEN,letterSpacing:1},tag:{fontSize:12,color:'#68756c',marginTop:3},
  auth:{padding:22,marginTop:25},content:{padding:18,paddingBottom:28},heading:{fontSize:24,fontWeight:'800',color:'#14251a',marginBottom:7},muted:{color:'#68756c',lineHeight:20,marginBottom:14},input:{backgroundColor:'#fff',borderWidth:1,borderColor:'#dce5de',borderRadius:12,padding:14,marginVertical:7,fontSize:15},
  primary:{backgroundColor:GREEN,padding:15,borderRadius:12,alignItems:'center',marginTop:8},primaryText:{color:'#fff',fontWeight:'800'},small:{fontSize:11,color:'#7a857d',lineHeight:17,marginTop:12},
  tiles:{flexDirection:'row',gap:10,marginVertical:12},tile:{flex:1,backgroundColor:'#e8f4ec',padding:14,borderRadius:14,minHeight:105,justifyContent:'center'},tileTitle:{fontWeight:'800',fontSize:16,color:GREEN,marginBottom:5},section:{fontSize:18,fontWeight:'800',marginTop:14,marginBottom:8,color:'#14251a'},
  job:{backgroundColor:'#fff',padding:15,borderRadius:14,marginBottom:10,borderWidth:1,borderColor:'#e5ebe6'},jobTitle:{fontSize:16,fontWeight:'800',color:'#14251a'},company:{fontWeight:'600',marginTop:4,marginBottom:5},pay:{fontWeight:'800',color:GREEN,marginTop:7},apply:{color:GREEN,fontWeight:'700',marginTop:8},
  nav:{flexDirection:'row',justifyContent:'space-around',backgroundColor:'#fff',paddingVertical:13,borderTopWidth:1,borderColor:'#e4eae5'},navItem:{paddingHorizontal:4},navText:{fontSize:12,color:'#68756c',fontWeight:'600'},active:{color:GREEN,fontWeight:'900'},
  chatBox:{minHeight:130,backgroundColor:'#fff',borderRadius:12,padding:10,marginBottom:10},bubble:{alignSelf:'flex-end',backgroundColor:'#e3f4e8',padding:10,borderRadius:12,marginVertical:4,maxWidth:'85%'},card:{backgroundColor:'#fff',padding:16,borderRadius:14,marginVertical:12},outline:{borderWidth:1,borderColor:GREEN,padding:14,borderRadius:12,alignItems:'center',marginTop:10},outlineText:{color:GREEN,fontWeight:'800'}
});
