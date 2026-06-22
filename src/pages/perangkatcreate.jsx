import { Alert, Box, Button, Card, CardTitle, CloseButton, Input, Text, NativeSelect } from "@chakra-ui/react";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const PerangkatCreate = () => {

    const [nama, setNama] = useState("");
    const [jenis, setJenis] = useState("");
    const [posisi, setPosisi] = useState("");
    const [error, setError] = useState(false);
    const [value, setValue] = useState("");
    const navigate = useNavigate();

    const handleTambah = async () => {

        if (!nama || !jenis || !posisi) {
            setError(true)
            return;
        }

        if (jenis !== "MOUSE" && jenis !== "KEYBOARD" && jenis !== "CPU" && jenis !== "MONITOR") {
            setError(true)
            return;
        }

        const url = "http://localhost/api/perangkatinsert.php";
        const body = { nama_perangkat: nama, jenis_perangkat: jenis, posisi: posisi };

        try {
            const response = await axios.post(url, body);
            if (response.data.STATUS === "BERHASIL") {
                navigate("/dashboard/perangkat");
            } else {
                navigate("/dashboard/perangkat/tambah")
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
                            <Text>Form Tambah Perangkat</Text>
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
                                placeholder="Jenis"
                                value={jenis}
                                onChange={(e) => { setJenis(e.target.value); }}
                            >
                                <option value="MOUSE">MOUSE</option>
                                <option value="KEYBOARD">KEYBOARD</option>
                                <option value="CPU">CPU</option>
                                <option value="MONITOR">MONITOR</option>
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
                                <option value="LAB A">LAB A</option>
                                <option value="LAB B">LAB B</option>
                                <option value="LAB C">LAB C</option>
                                <option value="LAB D">LAB D</option>
                            </NativeSelect.Field>
                            <NativeSelect.Indicator />
                        </NativeSelect.Root>
                        <Button onClick={() => { handleTambah() }} backgroundColor="teal" color="white" borderRadius="10px">
                            <Text>
                                Tambah Perangkat
                            </Text>
                        </Button>
                        <Button as={Link} to="/dashboard/perangkat" variant="outline" borderRadius="10px">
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

export default PerangkatCreate;