import { Alert, Box, Button, Card, CardTitle, CloseButton, Input, Text, NativeSelect } from "@chakra-ui/react";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const KaryawanCreate = () => {

    const [nama, setNama] = useState("");
    const [jabatan, setJabatan] = useState("");
    const [posisi, setPosisi] = useState("");
    const [error, setError] = useState(false);
    const navigate = useNavigate();

    const handleTambah = async () => {

        const url = "http://localhost/api/insertkaryawan.php";
        const body = { namaKaryawan: nama, jabatanKaryawan: jabatan, posisiKaryawan: posisi };

        try {
            const response = await axios.post(url, body);
            if (response.data.STATUS === "BERHASIL") {
                navigate("/dashboard/karyawan");
            } else {
                navigate("/dashboard/karyawan/tambah")
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <Box
                display="flex"
                flexDirection="column"
                width="100dvw"
                height="100dvh"
                justifyContent="center"
                alignItems="center"
            >
                <Card.Root width="50dvw" shadowColor="bg.emphasized" shadow="lg">
                    <Card.Header>
                        <CardTitle>
                            <Text>Form Tambah Karyawan</Text>
                        </CardTitle>
                    </Card.Header>
                    <Card.Body gapY="10px">
                        {error && (
                            <Alert.Root status="error">
                                <Alert.Indicator />
                                <Alert.Content>
                                    <Alert.Title>Error !</Alert.Title>
                                    <Alert.Description>
                                        Semua kolom wajib diisi !
                                    </Alert.Description>
                                </Alert.Content>
                                <CloseButton onClick={() => setError(false)} pos="relative" top="-2" insetEnd="-2" />
                            </Alert.Root>
                        )
                        }
                        <Input onChange={(e) => { setNama(e.target.value); }} placeholder="Nama" type="text" />
                        {/* <Input onChange={(e) => { setJenis(e.target.value); }} placeholder="Jenis" type="text" /> */}
                        <NativeSelect.Root>
                            <NativeSelect.Field
                                placeholder="Jabatan"
                                value={jabatan}
                                onChange={(e) => { setJabatan(e.target.value); }}
                            >
                                <option value="DIREKTUR">DIREKTUR</option>
                                <option value="CEO">CEO</option>
                                <option value="OPERASIONAL">OPERASIONAL</option>
                                <option value="ADMIN">ADMIN</option>
                                <option value="UMUM">UMUM</option>
                            </NativeSelect.Field>
                            <NativeSelect.Indicator />
                        </NativeSelect.Root>
                        {/* <Input onChange={(e) => { setPosisi(e.target.value); }} placeholder="Posisi" type="text" /> */}
                        <NativeSelect.Root>
                            <NativeSelect.Field
                                placeholder="Posisi"
                                value={posisi}
                                onChange={(e) => { setPosisi(e.target.value); }}
                            >
                                <option value="GDG ARIES">GDG ARIES</option>
                                <option value="GDG TAURUS">GDG TAURUS</option>
                                <option value="GDG GEMINI">GDG GEMINI</option>
                                <option value="GDG LEO">GDG LEO</option>
                                <option value="GDG LIBRA">GDG LIBRA</option>
                                <option value="GDG VIRGO">GDG VIRGO</option>
                                <option value="GDG SCORPIO">GDG SCORPIO</option>
                                <option value="GDG SAGITARIUS">GDG SAGITARIUS</option>
                                <option value="GDG CAPRICORN">GDG CAPRICORN</option>
                                <option value="GDG AQUARIUS">GDG AQUARIUS</option>
                                <option value="GDG CANCER">GDG CANCER</option>
                                <option value="GDG PISCES">GDG PISCES</option>
                            </NativeSelect.Field>
                            <NativeSelect.Indicator />
                        </NativeSelect.Root>
                        <Button onClick={() => { handleTambah() }} backgroundColor="teal" color="white" borderRadius="10px">
                            <Text>
                                Tambah Karyawan
                            </Text>
                        </Button>
                        <Button as={Link} to="/dashboard/karyawan" variant="outline" borderRadius="10px">
                            <Text>
                                Kembali
                            </Text>
                        </Button>
                    </Card.Body>
                </Card.Root>
            </Box>
        </>
    );
};

export default KaryawanCreate;