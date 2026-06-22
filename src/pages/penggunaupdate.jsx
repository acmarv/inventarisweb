import { Box, Button, Card, CardTitle, Input, Text } from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const PenggunaUpdate = () => {

    const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");
    const[nama, setNama] = useState("");
    const navigate = useNavigate();
    
    const {id} = useParams();
    console.log(id);

    const handleUpdate = async () => {
        const url = "http://localhost/api/penggunaupdate.php";
        const body = {username: username, password: password, nama: nama, id: id};

        try {
            const response = await axios.post(url,body)
            if (response.data.STATUS === "BERHASIL") {
                navigate("/dashboard/pengguna");
            } else {
                navigate("/dashboard/pengguna/update")
            }
        } catch (error) {
            print(error)
        }
    };

    const selectSatuPengguna = async () => {
        const url = `http://localhost/api/satupenggunaread.php?id=${id}`;

        try {
            const response = await axios.get(url);
            setNama(response.data["DATA"][0]["nama"]);
            setUsername(response.data["DATA"][0]["username"]);
            setPassword(response.data["DATA"][0]["password"]);
        } catch (error) {
            print(error);
        }
    };

    useEffect(() => {
        selectSatuPengguna();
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
                        <Text>Form Tambah Pengguna</Text>
                    </CardTitle>
                </Card.Header>
                <Card.Body gapY="10px">
                    <Input onChange={(e) => {setUsername(e.target.value);}} placeholder="Username" type="text" value={username} />
                    <Input onChange={(e) => {setPassword(e.target.value);}} placeholder="Password" type="password" value={password} />
                    <Input onChange={(e) => {setNama(e.target.value);}} placeholder="Nama" type="text" value={nama} />
                    <Button onClick={()=>{handleUpdate();}} backgroundColor="teal" color="white" borderRadius="10px">
                        <Text>
                            Update Pengguna
                        </Text>
                    </Button>
                    <Button as={Link} to="/dashboard/pengguna" variant="outline" borderRadius="10px">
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

export default PenggunaUpdate;