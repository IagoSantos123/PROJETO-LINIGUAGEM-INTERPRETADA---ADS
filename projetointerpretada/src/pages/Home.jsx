import React, { useState } from "react";
import {
  Box,
  Heading,
  VStack,
  HStack,
  IconButton,
  Button,
  useToast,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
} from "@chakra-ui/react";
import { DeleteIcon, EditIcon, AddIcon } from "@chakra-ui/icons";
import ProductForm from "../components/ProductForm";
import AlertDialogConfirm from "../components/AlertDialogConfirm";
import { products as initialProducts } from "../data/products";

export default function Home() {
  const [products, setProducts] = useState(initialProducts);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const toast = useToast();

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = () => {
    setProducts(products.filter((p) => p.id !== productToDelete.id));
    setIsDeleteOpen(false);
    toast({
      title: "Produto removido",
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  const handleEditClick = (product) => {
    setEditProduct(product);
    setIsFormOpen(true);
  };

  const handleAddClick = () => {
    setEditProduct(null);
    setIsFormOpen(true);
  };

  const handleSaveProduct = (newProduct) => {
    if (editProduct) {
      setProducts(products.map((p) => (p.id === newProduct.id ? newProduct : p)));
      toast({ title: "Produto editado", status: "success", duration: 2000, isClosable: true });
    } else {
      setProducts([newProduct, ...products]);
      toast({ title: "Produto cadastrado", status: "success", duration: 2000, isClosable: true });
    }
    setIsFormOpen(false);
  };

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const paginatedProducts = products.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <Box
      minH="100vh"
      bgGradient="linear(to-r, #10316f, #1a3b91)"
      p={{ base: 4, md: 6 }}
      display="flex"
      justifyContent="center"
      alignItems="flex-start"
    >
      <Box
        bg="white"
        p={{ base: 4, md: 8 }}
        rounded="2xl"
        shadow="2xl"
        w={{ base: "100%", sm: "95%", md: "800px" }}
        maxW="95%"
        border="1px solid #ccc"
        overflowX="auto"
      >
        <VStack spacing={6} align="stretch">
          {/* Cabeçalho */}
          <HStack justifyContent="space-between" flexWrap="wrap">
            <Heading as="h2" size="lg" color="#10316f">
              Lista de Produtos
            </Heading>
            <Button
              leftIcon={<AddIcon />}
              colorScheme="blue"
              mt={{ base: 2, md: 0 }}
              onClick={handleAddClick}
            >
              Novo Produto
            </Button>
          </HStack>

          {/* Tabela de produtos responsiva */}
          <Box overflowX="auto">
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "500px" }}>
              <thead style={{ backgroundColor: "#ebf4ff" }}>
                <tr>
                  <th style={{ padding: "10px", textAlign: "left" }}>Nome</th>
                  <th style={{ padding: "10px", textAlign: "left" }}>Tipo</th>
                  <th style={{ padding: "10px", textAlign: "left" }}>Valor</th>
                  <th style={{ padding: "10px", textAlign: "center" }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {paginatedProducts.map((product) => (
                  <tr key={product.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: "10px" }}>{product.name}</td>
                    <td style={{ padding: "10px" }}>{product.type}</td>
                    <td style={{ padding: "10px" }}>R$ {product.price.toFixed(2)}</td>
                    <td style={{ padding: "10px", textAlign: "center" }}>
                      <HStack spacing={2} justify="center">
                        <IconButton
                          icon={<EditIcon />}
                          aria-label="Editar"
                          colorScheme="teal"
                          size="sm"
                          onClick={() => handleEditClick(product)}
                        />
                        <IconButton
                          icon={<DeleteIcon />}
                          aria-label="Remover"
                          colorScheme="red"
                          size="sm"
                          onClick={() => handleDeleteClick(product)}
                        />
                      </HStack>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Box>

          {/* Paginação */}
          <HStack justify="center" mt={4} spacing={2} flexWrap="wrap">
            <Button
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              isDisabled={currentPage === 1}
            >
              Anterior
            </Button>
            {[...Array(totalPages)].map((_, i) => (
              <Button
                key={i}
                size="sm"
                colorScheme={currentPage === i + 1 ? "blue" : "gray"}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </Button>
            ))}
            <Button
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              isDisabled={currentPage === totalPages}
            >
              Próximo
            </Button>
          </HStack>
        </VStack>

        {/* Modal cadastro/edição */}
        <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} size="full">
          <ModalOverlay />
          <ModalContent m={{ base: 2, md: "auto" }} maxW="600px">
            <ModalHeader>{editProduct ? "Editar Produto" : "Novo Produto"}</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <ProductForm
                product={editProduct}
                onSave={handleSaveProduct}
                onClose={() => setIsFormOpen(false)}
              />
            </ModalBody>
          </ModalContent>
        </Modal>

        {/* Confirmação exclusão */}
        {isDeleteOpen && (
          <AlertDialogConfirm
            isOpen={isDeleteOpen}
            onClose={() => setIsDeleteOpen(false)}
            onConfirm={handleDeleteConfirm}
            message={`Tem certeza que deseja remover o produto "${productToDelete?.name}"?`}
          />
        )}
      </Box>
    </Box>
  );
}
