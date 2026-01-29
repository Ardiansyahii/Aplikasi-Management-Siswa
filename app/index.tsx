import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Text, TextInput, View, StyleSheet } from "react-native"; // Tambah View & Style agar rapi
import { useEffect, useState } from "react"; // Hapus 'use'
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function IndexPage() {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [grade, setGrade] = useState("");
    const [department, setDepartment] = useState("");

  useEffect(() => {
    getData();
  }, []);

  async function storeData() {
      await AsyncStorage.setItem('name', name);
      await AsyncStorage.setItem('age', age);
      await AsyncStorage.setItem('grade', grade);
      await AsyncStorage.setItem('department', department);
      alert("Data disimpan!");
  }

  async function removeData() {
      await AsyncStorage.removeItem('name');
      await AsyncStorage.removeItem('age');
      await AsyncStorage.removeItem('grade');
      await AsyncStorage.removeItem('department');
      setName('');
      setAge('');
      setGrade('');
      setDepartment('');
      alert("Data dihapus!");
  }

  async function getData() {
    const value = await AsyncStorage.getItem('name');
    const valueUmur = await AsyncStorage.getItem('age');
    const valueKelas = await AsyncStorage.getItem('grade');
    const valueJurusan = await AsyncStorage.getItem('department');
       if (valueUmur !== null) {
        setAge(valueUmur);
       }
        if (valueKelas !== null) {
        setGrade(valueKelas);
        }
        if (valueJurusan !== null) {
        setDepartment(valueJurusan);
        }
      if (value !== null) {
        setName(value);
        }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.label}>Nama Tersimpan: {name}</Text>
      <Text style={styles.label}>Umur Tersimpan: {age}</Text>
      <Text style={styles.label}>Kelas Tersimpan: {grade}</Text>
      <Text style={styles.label}>Jurusan Tersimpan: {department}</Text>
      
      <TextInput 
        style={styles.input}
        placeholder="Masukkan Nama" 
        onChangeText={setName}
        value={name} // supaya input sinkron dengan state
      />
        <TextInput 
        style={styles.input}
        placeholder="Masukkan Umur"
        onChangeText={setAge}
        value={age}
      />

        <TextInput
        style={styles.input}
        placeholder="Masukkan Kelas"
        onChangeText={setGrade}
        value={grade}
        />

        <TextInput
        style={styles.input}
        placeholder="Masukkan Jurusan"
        onChangeText={setDepartment}
        value={department}
        />

      
      <View style={styles.buttonContainer}>
        <Button title="Simpan" onPress={storeData} color="green" />
        <Button title="Hapus" onPress={removeData} color="red" />
        <Button title="Ambil Manual" onPress={getData} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
  buttonContainer: {
    gap: 10, // Memberi jarak antar tombol
  }
});

