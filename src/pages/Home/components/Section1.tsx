import {
    Box,
    Heading,
    Icon,
    Image,
    Text,
    VStack
} from "@chakra-ui/react";
import Section from "../../../common/Section";
import { MdCheckCircleOutline, MdPhone } from "react-icons/md";

import imagery from "../../../assets/img/picture4.jpeg";
import ContactBtns from "../../../common/Button/ContactBtns";

export default function Section1() {
    return (
        // <Container>
        <Box my={10}>
            <Section
                leftContent={
                    <VStack align="start">
                        <Heading size="lg">
                            Actie! Gratis herexamen 15 rijlessen
                            Genoeg lessen om te slegen zonder stress
                            {/* <Text ml={1} as="span" color="#00AEEF">
                                €570.25,-
                            </Text>*/}
                        </Heading>                      
                         
                        <Text fontWeight="medium" mt={4}>
                            Meld je snel aan want vol = vol!
                        </Text>

                        <ContactBtns
                            leftIcon={
                                <Icon
                                    as={MdPhone as unknown as React.ElementType}
                                />
                            }
                            leftText="+31685841714"
                            rightText="Direct aanmelden"
                        />
                    </VStack>
                }
                rightContent={
                    <Box borderRadius="lg" overflow="hidden" w="100%">
                        <Image src={imagery} alt="" w="100%" h="auto" />
                    </Box>
                }
            />
        </Box>
        // </Container>
    );
}
