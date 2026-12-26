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

                        {/* <Text fontSize="14px">
                            Naast de standaardpakketten die wij aanbieden loopt
                            er momenteel ook een tijdelijke actie bij ons.{" "}
                            <br />
                            <Text as="b">
                                Met onze pakketten bespaar je maar liefst €100,-
                            </Text>
                        </Text>*/}
                        {/* <Text
                            fontSize="12px"
                            fontStyle="italic"
                            color="gray.600"
                        >
                            *de actie is alleen geldig voor beginnende
                            leerlingen.
                        </Text>*/}
                       {/* <Text fontSize="14px">
                            Bekijk hier de{" "}
                            <Text
                                as="span"
                                color="orange.500"
                                fontWeight="bold"
                            >
                                actievoorwaarden
                            </Text>
                        </Text>*/}

                        {/*<VStack align="start" pt={2}>
                            {[
                                "Goedkoopste van Nederland",
                                "10 rijlessen (5 blokuren)",
                                "€57.25,- per uur",
                                "Beperkt aantal plekken beschikbaar"
                            ].map((item, i) => (
                                <Text key={i} fontSize={["14px", "12px"]}>
                                    <Icon
                                        as={
                                            MdCheckCircleOutline as unknown as React.ElementType
                                        }
                                        color="green.400"
                                        mr={2}
                                    />
                                    {item}
                                </Text>
                            ))}
                        </VStack>*/}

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
