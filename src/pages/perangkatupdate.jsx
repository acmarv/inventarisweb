import { Box, Button, Card, CardTitle, Input, Text } from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const PerangkatUpdate = () => {

    const[nama, setNama] = useState("");
    const[jenis, setJenis] = useState("");
    const[posisi, setPosisi] = useState("");
    const navigate = useNavigate();
    
    const {id} = useParams();
    console.log(id);

    const handleUpdate = async () => {
        const url = "http://localhost/api/perangkatupdate.php";
        const body = {nama_perangkat: nama, jenis_perangkat: jenis, posisi: posisi, id: id};

        try {
            const response = await axios.post(url,body)
            if (response.data.STATUS === "BERHASIL") {
                navigate("/dashboard/perangkat");
            } else {
                navigate("/dashboard/perangkat/update")
            }
        } catch (error) {
            print(error)
        }
    };

    const selectSatuPerangkat = async () => {
        const url = `http://localhost/api/satuperangkatread.php?id=${id}`;

        try {
            const response = await axios.get(url);
            setNama(response.data["DATA"][0]["nama_perangkat"]);
            setJenis(response.data["DATA"][0]["jenis_perangkat"]);
            setPosisi(response.data["DATA"][0]["posisi"]);
        } catch (error) {
            print(error);
        }
    };

    useEffect(() => {
        selectSatuPerangkat();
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
                        <Text>Form Tambah Perangkat</Text>
                    </CardTitle>
                </Card.Header>
                <Card.Body gapY="10px">
                    <Input onChange={(e) => {setNama(e.target.value);}} placeholder="Nama" type="text" value={nama} />
                    <Input onChange={(e) => {setJenis(e.target.value);}} placeholder="Jenis" type="text" value={jenis} />
                    <Input onChange={(e) => {setPosisi(e.target.value);}} placeholder="Posisi" type="text" value={posisi} />
                    <Button onClick={()=>{handleUpdate();}} backgroundColor="teal" color="white" borderRadius="10px">
                        <Text>
                            Update Perangkat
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

export default PerangkatUpdate;