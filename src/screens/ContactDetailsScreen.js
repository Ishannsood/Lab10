import React, { useEffect, useState } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import DetailRow from '../components/DetailRow';
import { ErrorView, LoadingView } from '../components/StatusViews';
import { getUser } from '../api/usersApi';

export default function ContactDetailsScreen({ route }) {
  const { userId } = route.params;

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadUser();
  }, [userId]);

  async function loadUser() {
    try {
      setLoading(true);
      setError(null);

      const data = await getUser(userId);
      setUser(data);
    } catch (err) {
      setError(err.message || 'Unable to load contact.');
    } finally {
      setLoading(false);
    }
  }

  // Opens a URL in another app; shows an alert (no crash, details stay
  // on screen) if no handler exists, e.g. an emulator without a dialer.
  async function openUrl(url, failureMessage) {
    try {
      await Linking.openURL(url);
    } catch (err) {
      Alert.alert('Unable to open', failureMessage);
    }
  }

  const dialPhoneNumber = (phone) =>
    openUrl(`tel:${phone}`, 'The dialer could not be opened.');

  if (loading) {
    return <LoadingView message="Loading contact..." />;
  }

  if (error) {
    return <ErrorView message={error} onRetry={loadUser} />;
  }

  if (!user) {
    return null;
  }

  const { address, company } = user;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{user.name}</Text>

      <DetailRow label="ID" value={user.id.toString()} />
      <DetailRow label="Username" value={user.username} />

      <Text style={styles.label}>Email</Text>
      <Pressable onPress={() => openUrl(`mailto:${user.email}`, 'No email app could be opened.')}>
        <Text style={styles.link}>{user.email}</Text>
      </Pressable>

      <Text style={styles.label}>Phone</Text>
      <Pressable onPress={() => dialPhoneNumber(user.phone)}>
        <Text style={styles.link}>{user.phone}</Text>
      </Pressable>

      <Text style={styles.label}>Website</Text>
      <Pressable onPress={() => openUrl(`https://${user.website}`, 'The website could not be opened.')}>
        <Text style={styles.link}>{user.website}</Text>
      </Pressable>

      <Text style={styles.section}>Address</Text>
      <DetailRow label="Street" value={address.street} />
      <DetailRow label="Suite" value={address.suite} />
      <DetailRow label="City" value={address.city} />
      <DetailRow label="Zip code" value={address.zipcode} />
      <DetailRow label="Latitude" value={address.geo.lat} />
      <DetailRow label="Longitude" value={address.geo.lng} />
      <Pressable
        onPress={() =>
          openUrl(
            `geo:${address.geo.lat},${address.geo.lng}?q=${address.geo.lat},${address.geo.lng}`,
            'No map application could be opened.'
          )
        }
      >
        <Text style={styles.link}>Open location in Maps</Text>
      </Pressable>

      <Text style={styles.section}>Company</Text>
      <DetailRow label="Name" value={company.name} />
      <DetailRow label="Catch phrase" value={company.catchPhrase} />
      <DetailRow label="Business" value={company.bs} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 18 },
  section: { fontSize: 20, fontWeight: '700', marginTop: 16, marginBottom: 10 },
  label: { fontSize: 13, fontWeight: '700' },
  link: {
    marginTop: 2,
    marginBottom: 10,
    fontSize: 16,
    color: '#0066cc',
    textDecorationLine: 'underline',
  },
});
