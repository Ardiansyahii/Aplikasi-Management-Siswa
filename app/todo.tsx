import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Alert, ScrollView, View } from "react-native";
import {
  Appbar,
  Button,
  Dialog,
  IconButton,
  List,
  Portal,
  Surface,
  Text,
  TextInput,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

// Definisi tipe data siswa
type Siswa = {
  id: string;
  nama: string;
  kelas: string;
  jurusan: string;
  nisn: string;
};

export default function StudentPage() {
  // --- STATE MANAGEMENT ---
  const [students, setStudents] = useState<Siswa[]>([]);
  const [loading, setLoading] = useState(true);

  // State untuk Input Form
  const [form, setForm] = useState({
    nama: "",
    kelas: "",
    jurusan: "",
    nisn: "",
  });

  // State untuk Edit
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    nama: "",
    kelas: "",
    jurusan: "",
    nisn: "",
  });

  async function loadData() {
    try {
      const storedStudents = await AsyncStorage.getItem("students");
      if (storedStudents) setStudents(JSON.parse(storedStudents));
    } catch (e) {
      console.error("Gagal load data", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // --- LOGIC FUNCTIONS ---

  const handleInputChange = (field: keyof typeof form, value: string) => {
    setForm({ ...form, [field]: value });
  };

  const handleEditChange = (field: keyof typeof editForm, value: string) => {
    setEditForm({ ...editForm, [field]: value });
  };

  // Tambah Siswa
  async function AddStudent() {
    if (!form.nama || !form.kelas || !form.jurusan || !form.nisn) {
      Alert.alert("Error", "Semua data wajib diisi!");
      return;
    }

    const newStudent: Siswa = {
      id: Date.now().toString(),
      ...form,
    };

    const updatedStudents = [...students, newStudent];
    setStudents(updatedStudents);
    setForm({ nama: "", kelas: "", jurusan: "", nisn: "" }); // Reset form
    await AsyncStorage.setItem("students", JSON.stringify(updatedStudents));
  }

  // Hapus Siswa Permanen
  async function deleteStudent(id: string) {
    Alert.alert("Konfirmasi", "Hapus data siswa ini?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          const updatedStudents = students.filter((s) => s.id !== id);
          setStudents(updatedStudents);
          await AsyncStorage.setItem(
            "students",
            JSON.stringify(updatedStudents),
          );
        },
      },
    ]);
  }

  // Memulai Edit
  function startEditing(student: Siswa) {
    setIsEditing(true);
    setEditId(student.id);
    setEditForm({
      nama: student.nama,
      kelas: student.kelas,
      jurusan: student.jurusan,
      nisn: student.nisn,
    });
  }

  // Menyimpan Edit
  async function saveEditStudent() {
    if (!editForm.nama || !editForm.kelas) return;

    const updatedStudents = students.map((s) =>
      s.id === editId ? { ...s, ...editForm } : s,
    );

    setStudents(updatedStudents);
    setIsEditing(false);
    setEditId(null);
    await AsyncStorage.setItem("students", JSON.stringify(updatedStudents));
  }

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading Data...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f0f2f5" }}>
      <Appbar.Header style={{ backgroundColor: "#fff", elevation: 4 }}>
        <Appbar.Content
          title="Data Siswa Sekolah"
          subtitle="Daftar Siswa Aktif"
        />
      </Appbar.Header>

      <View style={{ flex: 1, padding: 16 }}>
        {/* INPUT FORM */}
        <Surface
          style={{
            padding: 16,
            borderRadius: 12,
            elevation: 2,
            marginBottom: 20,
            backgroundColor: "white",
          }}
        >
          <Text
            style={{ marginBottom: 10, fontWeight: "bold", color: "#6200ee" }}
          >
            Tambah Siswa Baru
          </Text>
          <View style={{ gap: 10 }}>
            <TextInput
              label="Nama Lengkap"
              mode="outlined"
              dense
              value={form.nama}
              onChangeText={(v) => handleInputChange("nama", v)}
            />
            <View style={{ flexDirection: "row", gap: 10 }}>
              <TextInput
                label="Kelas"
                mode="outlined"
                dense
                style={{ flex: 1 }}
                value={form.kelas}
                onChangeText={(v) => handleInputChange("kelas", v)}
              />
              <TextInput
                label="Jurusan"
                mode="outlined"
                dense
                style={{ flex: 1 }}
                value={form.jurusan}
                onChangeText={(v) => handleInputChange("jurusan", v)}
              />
            </View>
            <TextInput
              label="NISN"
              mode="outlined"
              dense
              keyboardType="numeric"
              value={form.nisn}
              onChangeText={(v) => handleInputChange("nisn", v)}
            />
            <Button
              mode="contained"
              icon="account-plus"
              onPress={AddStudent}
              style={{ marginTop: 5 }}
            >
              Simpan Data
            </Button>
          </View>
        </Surface>

        {/* LIST DATA */}
        <Text style={{ marginBottom: 10, fontWeight: "bold" }}>
          {" "}
          Total: {students.length} Siswa
        </Text>
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          {students.map((student) => (
            <Surface
              key={student.id}
              style={{
                marginBottom: 10,
                borderRadius: 8,
                elevation: 1,
                backgroundColor: "#fff",
                borderLeftWidth: 5,
                borderLeftColor: "#6200ee",
              }}
            >
              <List.Item
                title={student.nama}
                titleStyle={{ fontWeight: "bold", fontSize: 16 }}
                description={`Kelas: ${student.kelas} | ${student.jurusan}\nNISN: ${student.nisn}`}
                descriptionNumberOfLines={2}
                left={(props) => <List.Icon {...props} icon="account" />}
                right={(props) => (
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <IconButton
                      icon="pencil"
                      size={20}
                      onPress={() => startEditing(student)}
                    />
                    <IconButton
                      icon="delete"
                      iconColor="red"
                      size={20}
                      onPress={() => deleteStudent(student.id)}
                    />
                  </View>
                )}
              />
            </Surface>
          ))}

          {students.length === 0 && (
            <Text style={{ textAlign: "center", marginTop: 40, color: "gray" }}>
              Belum ada data siswa.
            </Text>
          )}
        </ScrollView>
      </View>

      {/* DIALOG EDIT */}
      <Portal>
        <Dialog visible={isEditing} onDismiss={() => setIsEditing(false)}>
          <Dialog.Title>Edit Data Siswa</Dialog.Title>
          <Dialog.Content style={{ gap: 10 }}>
            <TextInput
              label="Nama"
              mode="outlined"
              value={editForm.nama}
              onChangeText={(v) => handleEditChange("nama", v)}
            />
            <TextInput
              label="Kelas"
              mode="outlined"
              value={editForm.kelas}
              onChangeText={(v) => handleEditChange("kelas", v)}
            />
            <TextInput
              label="Jurusan"
              mode="outlined"
              value={editForm.jurusan}
              onChangeText={(v) => handleEditChange("jurusan", v)}
            />
            <TextInput
              label="NISN"
              mode="outlined"
              keyboardType="numeric"
              value={editForm.nisn}
              onChangeText={(v) => handleEditChange("nisn", v)}
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setIsEditing(false)}>Batal</Button>
            <Button onPress={saveEditStudent}>Update</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}
