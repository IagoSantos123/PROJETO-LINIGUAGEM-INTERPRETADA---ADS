import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Input,
  VStack,
  FormControl,
  FormLabel,
  useToast,
} from "@chakra-ui/react";

export default function ProductForm({ product, onSave, onClose }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");
  const toast = useToast();

  useEffect(() => {
    if (product) {
      setName(product.name);
      setType(product.type);
      setPrice(product.price ?? ""); // agora usa price
    }
  }, [product]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !type || price === "") {
      toast({
        title: "Preencha todos os campos",
        status: "warning",
        duration: 2000,
        isClosable: true,
      });
      return;
    }

    const newProduct = {
      id: product ? product.id : Date.now(),
      name,
      type,
      price: parseFloat(price), // converte para número
    };

    onSave(newProduct);
    onClose();
  };

  return (
    <Box bg="white" p={6} rounded="xl" shadow="md">
      <form onSubmit={handleSubmit}>
        <VStack spacing={4}>
          <FormControl>
            <FormLabel>Nome</FormLabel>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome do produto"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Tipo</FormLabel>
            <Input
              value={type}
              onChange={(e) => setType(e.target.value)}
              placeholder="Tipo do produto"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Valor</FormLabel>
            <Input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Valor em R$"
              min={0}
              step={0.01}
            />
          </FormControl>

          <Button colorScheme="blue" type="submit" width="full">
            {product ? "Editar Produto" : "Cadastrar Produto"}
          </Button>
          <Button variant="outline" onClick={onClose} width="full">
            Cancelar
          </Button>
        </VStack>
      </form>
    </Box>
  );
}
