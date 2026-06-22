import { Box, Button, Card, CardTitle, Input, Text } from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const KaryawanUpdate = () => {

    const[nama, setNama] = useState("");
    const[jabatan, setJabatan] = useState("");
    const[posisi, setPosisi] = useState("");
    const navigate = useNavigate();
    
    const {id} = useParams();
    console.log(id);

    const handleUpdate = async () => {
        const url = "http://localhost/api/updatekaryawan.php";
        const body = {namaKaryawan: nama, jabatanKaryawan: jabatan, posisiKaryawan: posisi, id: id};

        try {
            const response = await axios.post(url,body)
            if (response.data.STATUS === "BERHASIL") {
                navigate("/dashboard/karyawan");
            } else {
                navigate("/dashboard/karyawan/update")
            }
        } catch (error) {
            print(error)
        }
    };

    const selectSatuKaryawan = async () => {
        const url = `http://localhost/api/satukaryawanread.php?id=${id}`;

        try {
            const response = await axios.get(url);
            setNama(response.data["DATA"][0]["namaKaryawan"]);
            setJabatan(response.data["DATA"][0]["jabatanKaryawan"]);
            setPosisi(response.data["DATA"][0]["posisiKaryawan"]);
        } catch (error) {
            print(error);
        }
    };

    useEffect(() => {
        selectSatuKaryawan();
    }, []);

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
                    <Input onChange={(e) => {setNama(e.target.value);}} placeholder="Nama" type="text" value={nama} />
                    <Input onChange={(e) => {setJabatan(e.target.value);}} placeholder="Jabatan" type="text" value={jabatan} />
                    <Input onChange={(e) => {setPosisi(e.target.value);}} placeholder="Posisi" type="text" value={posisi} />
                    <Button onClick={()=>{handleUpdate();}} backgroundColor="teal" color="white" borderRadius="10px">
                        <Text>
                            Update Karyawan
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

export default KaryawanUpdate;