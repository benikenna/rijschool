import {
    Box,
    Heading,
    Icon,
    Image,
    Text,
    VStack
} from "@chakra-ui/react";
import Section from "../../../common/Section";
import { MdOutlineArrowForward, MdPhone } from "react-icons/md";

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
                            Actie! Gratis herexamen 15 rijlessen..
                            {/*<Text ml={1} as="span" color="#00AEEF">
                             €570.25,
                            </Text>*/}
                        </Heading>

                        <Text fontSize="14px">
                            Genoeg lessen om te slagen zonder stress.{" "}
                            {/* <br />
                           <Text as="b">
                               // Met onze pakketten bespaar je maar liefst €100,-
                            </Text>*/}
                        </Text>
                        <Text
                            fontSize="12px"
                            fontStyle="italic"
                            color="gray.600"
                        >
                            *de actie is alleen geldig voor beginnende
                            leerlingen.
                        </Text>                       

                        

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
