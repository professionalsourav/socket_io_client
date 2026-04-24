import {
  Button,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputRightElement,
  VStack,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [show, setShow] = useState(false);
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
   const [cpassword, setCpassword] = useState();
   const [loading, setLoading] = useState(false);
   const[pic, setPic] = useState();
   const toast = useToast();
   const navigate = useNavigate();

  const handleClick = () => {setShow(!show)};

  const postDetails = (pics) => {
   
    setLoading(true);

    if(pics === undefined){
        toast({
            title: "please select an image!",
            status: "warning",
            duration: 5000,
            isClosable: true,
            position: "bottom",
        });
        return;
    }

    if(pics.type === "image/jpeg" || pics.type === "image/png"){
        const data = new FormData();
        data.append("file", pics);
        data.append("upload_preset", "socket_io");
        data.append("cloud_name", "dncqsxqvs");
        fetch("https://api.cloudinary.com/v1_1/dncqsxqvs/image/upload",{
            method: "post",
            body: data
        }).then((res) => res.json())
          .then(data => {
            setPic(data.url.toString());
            console.log(data.url.toString());
            setLoading(false);
          })
          .catch((err) => {
            console.log(err);
            setLoading(false);
          });
    } else {
        toast({
            title: "please select an image",
            status: "warning",
            duration: 5000,
            isClosable: true,
            position: "bottom",
        });
        setLoading(false);
        return;
    }

  };

  const submitHandler = async () => {
      setLoading(true);
      if(!name || !email || !password || !cpassword){
        toast({
            title: "please fill all the fields",
            status: "warning",
            duration: 5000,
            isClosable: true,
            position: "bottom",
        });
        setLoading(false);
        return;
      }
       if(password !== cpassword) {
        toast({
            title: "passwords do not match",
            status: "warning",
            duration: 5000,
            isClosable: true,
            position: "bottom"
        });
        setLoading(false);
        return;
       }

       try {
        // const config = {
        //     Headers : {
        //         "Content-type": "application/json",
        //     },
        // };

        const { data } = await axios.post("/api/user/signup", {name, email, password, pic});
        toast({
            title: "registration sucessful",
            status: "success",
            duration: 5000,
            isClosable: true,
            position: "bottom",
        });

        localStorage.setItem("userInfo", JSON.stringify(data));

        setLoading(false);
        navigate("/chat");
        
       } catch (error) {
        
       }
  }

  return (
    <VStack spacing="5px" color="black">
      <FormControl id="first-name" isRequired>
        <FormLabel>Name</FormLabel>
        <Input
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </FormControl>

      <FormControl id="email" isRequired>
        <FormLabel>Email</FormLabel>
        <Input
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </FormControl>

      <FormControl id="password" isRequired>
        <FormLabel>Password</FormLabel>
        <InputGroup size="md">
          
          <Input
            type={show ? "text" : "password"}
            placeholder="Enter Your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <InputRightElement width="4.5rem">
            <Button h="1.75rem" size="sm" onClick={handleClick}>
              {show ? "Hide" : "Show"}
            </Button>
          </InputRightElement>
        </InputGroup>
      </FormControl>

      <FormControl id="confirm password" isRequired>
        <FormLabel>Confirm Password</FormLabel>
        <InputGroup size="md">
          
          <Input
            type={show ? "text" : "password"}
            placeholder="Enter Your Password"
            value={cpassword}
            onChange={(e) => setCpassword(e.target.value)}
          />
          <InputRightElement width="4.5rem">
            <Button h="1.75rem" size="sm" onClick={handleClick}>
              {show ? "Hide" : "Show"}
            </Button>
          </InputRightElement>
        </InputGroup>
      </FormControl>

       <FormControl>
        <FormLabel>Upload</FormLabel>
        <Input
        type="file"
        p={1.5}
        accept="image/*"
        onChange={(e) => {postDetails(e.target.files[0])}}
        />
       </FormControl>


       <Button
       colorScheme="blue"
       width="100%"
       style={{marginTop: 15}}
       onClick={submitHandler}
       isLoading = {loading}
       >Sign Up</Button>


    </VStack>
  );
};

export default Signup;
