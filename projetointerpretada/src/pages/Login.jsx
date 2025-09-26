import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { users } from "../data/users";
import {
  Box,
  Button,
  Input,
  InputGroup,
  InputLeftElement,
  VStack,
  useToast,
  Text,
  Link,
  Image,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverArrow,
  PopoverCloseButton,
  PopoverHeader,
  PopoverBody,
  IconButton,
  Divider,
} from "@chakra-ui/react";
import { AtSignIcon, LockIcon, InfoIcon } from "@chakra-ui/icons";
import Logo from "../assets/adslogo.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const toast = useToast();

  const handleLogin = (e) => {
    e.preventDefault();

    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      toast({
        title: "Login realizado!",
        description: `Bem-vindo, ${user.name}`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      navigate("/home");
    } else {
      setError("Email ou senha incorretos");
      toast({
        title: "Erro",
        description: "Credenciais inválidas",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  return (
    <Box
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bgGradient="linear(to-r, #10316f, #1a3b91)"
      p={4}
      position="relative"
    >
      {/* Ícone de ajuda no canto superior direito */}
      <Box position="absolute" top={4} right={4}>
        <Popover placement="bottom-end">
          <PopoverTrigger>
            <IconButton
              icon={<InfoIcon />}
              aria-label="Informações do projeto"
              variant="solid"
              colorScheme="blue"
              borderRadius="full"
              boxShadow="md"
            />
          </PopoverTrigger>
          <PopoverContent
            borderRadius="xl"
            borderColor="#1a3b91"
            boxShadow="xl"
            bg="white"
            maxW="300px"
          >
            <PopoverArrow bg="white" />
            <PopoverCloseButton />
            <PopoverHeader fontWeight="bold" fontSize="md" color="#10316f">
              Informações do Projeto
            </PopoverHeader>
            <Divider />
            <PopoverBody mt={2}>
              <Text fontWeight="semibold" mb={1}>
                Projeto: <Text as="span" fontWeight="normal">Programar em Linguagem Interpretada</Text>
              </Text>
              <Text fontWeight="semibold" mb={1}>
                Professor: <Text as="span" fontWeight="normal">Bruno Vasconcelos</Text>
              </Text>
              <Text fontWeight="semibold">
                Alunos:
              </Text>
              <Text fontSize="sm" mt={1} ml={2} lineHeight="tall">
                • Iago Edson Santos Lucena<br/>
                • Gustavo Paula Cabral<br/>
                • Daniel Almeida Diniz
              </Text>
            </PopoverBody>
          </PopoverContent>
        </Popover>
      </Box>

      <Box
        bg="white"
        p={10}
        rounded="2xl"
        shadow="2xl"
        w={{ base: "90%", sm: "400px" }}
        maxW="400px"
        textAlign="center"
      >
        {/* Logo no lugar do texto */}
        <Image src={Logo} alt="Logo" mx="auto" mb={6} maxW="200px" />

        <form onSubmit={handleLogin}>
          <VStack spacing={4}>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <AtSignIcon color="gray.400" />
              </InputLeftElement>
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                focusBorderColor="#10316f"
              />
            </InputGroup>

            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <LockIcon color="gray.400" />
              </InputLeftElement>
              <Input
                type="password"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                focusBorderColor="#10316f"
              />
            </InputGroup>

            {error && <Text color="red.500">{error}</Text>}

            <Button
              type="submit"
              bg="#10316f"
              color="white"
              width="full"
              _hover={{ bg: "#1a3b91" }}
              size="lg"
              mt={2}
            >
              Entrar
            </Button>

            <Box
              w="full"
              display="flex"
              justifyContent="space-between"
              fontSize="sm"
            >
              <Link
                color="#10316f"
                onClick={() => alert("Redirecionar para recuperar senha")}
              >
                Esqueci minha senha
              </Link>
              <Link color="#10316f" onClick={() => navigate("/register")}>
                Cadastrar-se
              </Link>
            </Box>
          </VStack>
        </form>
      </Box>
    </Box>
  );
}
