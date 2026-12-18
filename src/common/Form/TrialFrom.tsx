import {
    Button,
    Input,
    Select,
    SimpleGrid,
    Stack,
    Textarea,
    useToast
} from "@chakra-ui/react";
import { capCase } from "../../utils/utils";
import { useState } from "react";
import { ADMIN_EMAIL } from "../../constants/config";

export default function TrialForm() {
    const toast = useToast();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        education: "",
        dob: "",
        resident: "",
        postCode: "",
        address: "",
        phoneNumber: "",
        foundUs: "",
        optMessage: ""
    });

    const handleChange = (e: any) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async () => {
        setLoading(true);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);

        try {
            const response = await fetch(
                `https://formsubmit.co/ajax/${encodeURIComponent(ADMIN_EMAIL)}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    },
                    signal: controller.signal,
                    body: JSON.stringify({
                        _subject: `Nieuwe gratis proefles aanvraag - ${formData.name}`,
                        _replyto: formData.email,
                        _template: "table",
                        _captcha: "false",
                        Opleiding: formData.education,
                        Naam: formData.name,
                        Geboortedatum: formData.dob,
                        Email: formData.email,
                        Woonplaats: formData.resident,
                        Postcode: formData.postCode,
                        Adres: formData.address || "-",
                        Telefoonnummer: formData.phoneNumber,
                        "Hoe heb je ons gevonden": formData.foundUs,
                        Bericht: formData.optMessage || "-"
                    })
                }
            );

            const result = await response.json();
            if (!response.ok || result?.success === "false" || result?.success === false) {
                throw new Error(result?.message || "Failed to send message.");
            }

            toast({
                title: "Aanvraag verzonden.",
                description: "We hebben je aanvraag voor een gratis proefles ontvangen.",
                status: "success",
                duration: 5000,
                isClosable: true
            });

            setFormData({
                name: "",
                email: "",
                education: "",
                dob: "",
                resident: "",
                postCode: "",
                address: "",
                phoneNumber: "",
                foundUs: "",
                optMessage: ""
            });
        } catch (error: any) {
            console.error("Trial form submission error:", error);
            const message =
                error?.name === "AbortError"
                    ? "Verzoek duurde te lang. Probeer het opnieuw."
                    : error?.message || "Er is iets misgegaan. Probeer het later opnieuw.";

            toast({
                title: "Fout bij verzenden",
                description: message,
                status: "error",
                duration: 6000,
                isClosable: true
            });
        } finally {
            clearTimeout(timeoutId);
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={e => {
                e?.preventDefault();
                handleSubmit();
            }}
        >
            <Stack px={6}>
                <Select
                    fontSize={"12px"}
                    fontWeight={400}
                    placeholder="Selecteer je opleiding"
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                    isRequired
                >
                    {[
                        "Autorijles",
                        // "Motorrijles",
                        "Spoedcursus",
                        // "Theoriecursus",
                        // "Opfriscursus"
                    ].map((status: any, i) => (
                        <option key={i} value={status}>
                            {capCase(status)}{" "}
                        </option>
                    ))}
                </Select>
                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                    <Input
                        fontSize={"12px"}
                        fontWeight={400}
                        placeholder="Naam"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        isRequired
                    />
                    <Input
                        fontSize={"12px"}
                        fontWeight={400}
                        placeholder="Geboortedatum"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        isRequired
                    />
                    <Input
                        fontSize={"12px"}
                        fontWeight={400}
                        placeholder="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        isRequired
                    />
                    <Input
                        fontSize={"12px"}
                        fontWeight={400}
                        placeholder="Woonplaats"
                        name="resident"
                        value={formData.resident}
                        onChange={handleChange}
                        isRequired
                    />
                    <Input
                        fontSize={"12px"}
                        fontWeight={400}
                        placeholder="Postcode"
                        name="postCode"
                        value={formData.postCode}
                        onChange={handleChange}
                        isRequired
                    />
                    <Input
                        fontSize={"12px"}
                        fontWeight={400}
                        placeholder="Adres"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                    />
                    <Input
                        fontSize={"12px"}
                        fontWeight={400}
                        placeholder="Telefoonnummer"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        isRequired
                    />
                    <Select
                        fontSize={"12px"}
                        fontWeight={400}
                        placeholder="Hoe heb je ons gevonden?"
                        name="foundUs"
                        value={formData.foundUs}
                        onChange={handleChange}
                        isRequired
                    >
                        {[
                            "Via Google",
                            "Via Facebook of Instagram",
                            "Via een vriend of vriendin",
                            "Ergens anders"
                        ].map((status: any, i) => (
                            <option key={i} value={status}>
                                {capCase(status)}{" "}
                            </option>
                        ))}
                    </Select>
                </SimpleGrid>
                <Textarea
                    fontSize={"12px"}
                    fontWeight={400}
                    placeholder="Eventuele bericht (niet verplicht)"
                    mt={4}
                    name="optMessage"
                    value={formData.optMessage}
                    onChange={handleChange}
                />
                <Button
                    type="submit"
                    fontSize={"12px"}
                    fontWeight={400}
                    colorScheme="orange"
                    w="100%"
                    my={4}
                    isDisabled={loading}
                    isLoading={loading}
                >
                    {"Gratis proefles aanvragen →"}
                </Button>
            </Stack>
        </form>
    );
}
