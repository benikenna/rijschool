import {
    Box,
    Heading,
    Icon,
    Image,
    VStack
} from "@chakra-ui/react";
import { Container } from "../../../styling/layout";
import Section from "../../../common/Section";
import { MdPhone } from "react-icons/md";
//import imagery from "../../../assets/img/picture4a.jpeg";
import ContactBtns from "../../../common/Button/ContactBtns";

const webpackRequire = require as NodeRequire & {
    context: (
        directory: string,
        useSubdirectories: boolean,
        pattern: RegExp
    ) => ((key: string) => string) & { keys: () => string[] };
};

const images = webpackRequire.context(
  "../../../assets/img/dec",
  false,
  /\.(png|jpe?g|webp)$/i
);

const imageList = images.keys().map(images);

export default function Section1() {
    return (
        <Container>
            <Box my={10}>
                <Section
                    leftContent={
                        <Box
  display="grid"
  gridTemplateColumns={{
    base: "repeat(2, 1fr)",
    md: "repeat(3, 1fr)",
  }}
  gap={3}
  w="100%"
>
    {imageList.map((image, index) => (
    <Image
      key={index}
      src={image as string}
      alt={`Success story ${index + 1}`}
      w="100%"
      h="200px"
      objectFit="cover"
      borderRadius="lg"
    />
  ))}
</Box>
                                                    
                            }
                            rightContent={
                                
                                <VStack align="start" p={5}>
                                    <Heading size="xl">
                                        Success Stories
                                    </Heading>                                                
                            <ContactBtns
                                leftIcon={
                                    <Icon
                                        as={
                                            MdPhone as unknown as React.ElementType
                                        }
                                    />
                                }
                                leftText="+31685841714"
                                rightText="Gratis proefles aanvragen"
                            />
                        </VStack>
                    }
                />
            </Box>
        </Container>
    );
}
