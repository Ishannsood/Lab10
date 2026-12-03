import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

import ContactRow from '../components/ContactRow';
import { ErrorView, LoadingView } from '../components/StatusViews';
import { getUsers } from '../api/usersApi';

export default function ContactListScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      setLoading(true);
      setError(null);

      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message || 'Unable to load contacts.');
    } finally {
      setLoading(false);
    }
  }

  // Extension: filter contacts by name
  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.name.toLowerCase().includes(q));
  }, [users, query]);

  if (loading) {
    return <LoadingView message="Loading contacts..." />;
  }

  if (error) {
    return <ErrorView message={error} onRetry={loadUsers} />;
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search by name"
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={<Text style={styles.empty}>No contacts found.</Text>}
        renderItem={({ item }) => (
          <ContactRow
            user={item}
            onPress={() => navigation.navigate('Details', { userId: item.id })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  search: {
    margin: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    fontSize: 16,
  },
  empty: { textAlign: 'center', marginTop: 24 },
});
