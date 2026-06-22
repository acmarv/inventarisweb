import { Box, Button, Dialog, Heading, Portal, Table, Text } from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Perangkat = () => {

  const [perangkat, setPerangkat] = useState([]);

  const selectPerangkat = async () => {
    const url = "http://localhost/api/perangkatread.php";
    try {
      const response = await axios.get(url);
      setPerangkat(response.data["DATA"]);
    } catch (error) {
      console.log(error)
    }
  };

  useEffect(() => {
    selectPerangkat();
  }, []);

  const handleHapus = async (id) => {
    const url = "http://localhost/api/perangkatdelete.php";
    const body = {id: id};

    try {
        const response = await axios.post(url, body);

        if (response.data.STATUS === "BERHASIL") {
            await selectPengguna();
        }
    }catch (error) {
        console.log(error);
    }
};

  return (
    <>
      <Heading size="xl" textAlign="center" padding="10px">
        Tabel Perangkat
      </Heading>
      <Box padding="10px">
        <Button as={Link} to="tambah" variant="solid" bgColor="teal">
          Tambah Perangkat
        </Button>
      </Box>
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>No</Table.ColumnHeader>
            <Table.ColumnHeader>Nama</Table.ColumnHeader>
            <Table.ColumnHeader>Jenis</Table.ColumnHeader>
            <Table.ColumnHeader>Posisi</Table.ColumnHeader>
            <Table.ColumnHeader>Aksi</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {perangkat.map((item, index) => (
            <Table.Row key={item.id}>
              <Table.Cell>{index + 1}</Table.Cell>
              <Table.Cell>{item.nama_perangkat}</Table.Cell>
              <Table.Cell>{item.jenis_perangkat}</Table.Cell>
              <Table.Cell>{item.posisi}</Table.Cell>
              <Table.Cell>
                <Button as={Link} to={`update/${item.id}`} margin="2px" bgColor="blue.400">Ubah</Button>
                <Dialog.Root>
                  <Dialog.Trigger asChild>
                    <Button margin="2px" bgColor="red.400">
                      Hapus
                    </Button>
                  </Dialog.Trigger>
                  <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                      <Dialog.Content>
                        <Dialog.Header>
                          <Dialog.Title>Konfirmasi Hapus</Dialog.Title>
                        </Dialog.Header>
                        <Dialog.Body>
                          <Text>Apakah Anda yakin hapus data {item.nama} ?</Text>
                        </Dialog.Body>
                        <Dialog.Footer>
                          <Dialog.ActionTrigger asChild>
                            <Button variant="outline">Batal</Button>
                          </Dialog.ActionTrigger>
                          <Dialog.ActionTrigger asChild>
                            <Button onClick={() => { handleHapus(item.id) }} bgColor="red.500">Hapus</Button>
                          </Dialog.ActionTrigger>
                        </Dialog.Footer>
                      </Dialog.Content>
                    </Dialog.Positioner>
                  </Portal>
                </Dialog.Root>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </>
  );
};

export default Perangkat;
