import React, { useState } from "react";
import{ Text, Stack, Inline, Button, Form, HelperMessage, useForm,
    FormSection,
    FormFooter,
    Box,
    Label,
    Textfield,
    ErrorMessage,
    ValidMessage,
    RequiredAsterisk
 } from '@forge/react';
import Link from '../common/Link';
import { PATHS } from '../constants/path';
import { invoke } from '@forge/bridge';

const TokenPage = () => {
    const { handleSubmit, register, getFieldId, formState } = useForm();
    const { errors, touchedFields } = formState;

    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);

    const handleSaveToken = async (data) => {
        try {
            await invoke('saveGithubToken', data.token);
            setSuccess(true);
            setError(false);
        } catch (error) {
            console.error(error);
            setError(true);
        }
    }

  return (
    <Stack>
        <Inline>
            <Text>Token Page</Text>
            <Text>Here you can add your GitHub token:</Text>
        </Inline>
        <Inline>
            <Form onSubmit={handleSubmit(handleSaveToken)}>
                <FormSection>
                    <Stack space="space.100">
                        <Box>
                        <Label labelFor={getFieldId("token")}>
                            Token
                            <RequiredAsterisk />
                            </Label>
                        <Textfield
                            {...register("token", {
                                required: true,
                            })}
                            />
                            {errors["token"] && (
                            <ErrorMessage>Please enter a valid data</ErrorMessage>
                            )}
                            {!touchedFields["token"] && !errors["token"] && (
                            <HelperMessage>
                                You can use your token
                            </HelperMessage>
                            )}
                            {touchedFields["token"] && !errors["token"] && (
                            <ValidMessage>Nice, this is a valid token</ValidMessage>
                            )}
                        </Box>
                    </Stack>
                </FormSection>
                <FormFooter>
                    <Button appearance="primary" type="submit">
                        Save
                    </Button>
                </FormFooter>
                </Form>

            <HelperMessage>
                {success ? 'Token saved successfully' : ''}
                {error ? 'Error saving token' : ''}
            </HelperMessage>
        </Inline>
        <Inline>
            <Link to={PATHS.HOME}>Go To Home</Link>
            <Link to={PATHS.PR_LIST}>Go to PR List</Link>
      </Inline>
    </Stack>
  );
}

export default TokenPage;