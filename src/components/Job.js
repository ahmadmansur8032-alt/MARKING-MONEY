import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export default function Job({ job, onPress, styles }) {
  return (
    <TouchableOpacity style={styles.job} onPress={onPress}>
      <Text style={styles.jobTitle}>{job.title}</Text>
      <Text style={styles.company}>{job.company}</Text>
      <Text style={styles.muted}>{job.location} • {job.type}</Text>
      <Text style={styles.pay}>{job.pay}</Text>
      <Text style={styles.apply}>View Details / Apply  →</Text>
    </TouchableOpacity>
  );
}
