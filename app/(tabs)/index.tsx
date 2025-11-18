import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, TextInput, Pressable, Modal, FlatList } from 'react-native';


const songs = [
  {
    id: '1',
    name: 'Song One',
    artist: 'Artist A',
    songImg: 'https://reactnative.dev/img/tiny_logo.png'
  },
  {
    id: '2',
    name: 'Song Two',
    artist: 'Artist B',
    songImg: 'https://reactnative.dev/img/tiny_logo.png'
  },
  {
    id: '3',
    name: 'Song Three',
    artist: 'Artist C',
    songImg: 'https://reactnative.dev/img/tiny_logo.png'
  }
]

export default function HomeScreen() {
  const [songList, setSongList] = useState(songs);
  const [newSongName, setNewSongName] = useState('');
  const [newArtist, setNewArtist] = useState('');
  const [newSongImg, setNewSongImg] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);

  const addNewSong = () => {
    const newSong = {
      id: (songList.length + 1).toString(),
      name: newSongName,
      artist: newArtist,
      songImg: newSongImg,
    }
    setSongList([...songList, newSong]);
    setNewSongName('');
    setNewArtist('');
    setNewSongImg('');
  }

  type Song = {
    id: string;
    name: string;
    artist: string;
    songImg: string;
  }

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        data={songList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.songItem}
            onPress={() => {
              setModalVisible(true);
              setSelectedSong(item);
            }}>
            <Text style={styles.songName}>{item.name}</Text>
          </Pressable>
        )}>
      </FlatList>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={newSongName}
          onChangeText={setNewSongName}
          placeholder="Song name"
        />
        <TextInput
          style={styles.input}
          value={newArtist}
          onChangeText={setNewArtist}
          placeholder="Artist"
        />
        <TextInput
          style={styles.input}
          value={newSongImg}
          onChangeText={setNewSongImg}
          placeholder="Image URL"
        />
      </View>
      <Pressable
        style={styles.addButton}
        onPress={() => addNewSong()}>
        <Text style={styles.addButtonText}>Add Song</Text>
      </Pressable>
      <Modal
        style={styles.modal}
        visible={modalVisible}
        transparent={true}
        animationType="slide">
        <Pressable
          style={styles.modalBackground}
          onPress={() => setModalVisible(false)}>
          {selectedSong && (
            <Pressable
              style={styles.modalContent}>
              <Image
                source={{ uri: selectedSong.songImg }}
                style={styles.songImage}
              />
              <View style={styles.songDetails}>
                <Text style={styles.songName}>{selectedSong.name}</Text>
                <Text style={styles.songArtist}>{selectedSong.artist}</Text>
              </View>
              <Pressable
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}>
                <Text style={styles.closeButtonText}>Close</Text>
              </Pressable>
            </Pressable>
          )}
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  list: {
    flex: 1,
    marginVertical: 15,
    padding: 10,
    borderRadius: 8,
    gap: 10,
  },
  songItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: '#f9f9f9',
    borderRadius: 5,
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: 15,
  },
  songName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  inputContainer: {
    justifyContent: 'center',
    gap: 10,
    marginVertical: 15,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    width: '70%',
    alignSelf: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  songImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginBottom: 15,
  },
  songDetails: {
    alignItems: 'center',
    marginBottom: 15,
  },
  songArtist: {
    fontSize: 16,
    color: '#666',
  },
  closeButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  

});
