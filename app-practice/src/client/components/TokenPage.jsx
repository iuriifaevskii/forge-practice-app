import React, { useState } from "react";
import { Text, Stack, Inline, Button, Form, HelperMessage, useForm,
    FormSection,
    FormFooter,
    Box,
    Label,
    Textfield,
    ErrorMessage,
    ValidMessage,
    RequiredAsterisk,
    Heading,
    SectionMessage
 } from '@forge/react';
import Link from '../common/Link';
import { PATHS } from '../constants/path';
import { invoke, showFlag } from '@forge/bridge';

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
            
            showFlag({
                id: `token-success-${Date.now()}`,
                title: "Token Saved",
                type: "success",
                description: "Your GitHub token has been saved successfully.",
                isAutoDismiss: true,
            });
        } catch (error) {
            console.error(error);
            setError(true);
            
            showFlag({
                id: `token-error-${Date.now()}`,
                title: "Save Failed",
                type: "error",
                description: "Failed to save your GitHub token. Please try again.",
                isAutoDismiss: true,
            });
        }
    }

  return (
    <Stack space="space.300">
      <Box padding="space.200" backgroundColor="color.background.brand.bold">
        <Stack space="space.100">
          <Heading size="large">GitHub Token Configuration</Heading>
          <Text>Securely store your GitHub personal access token</Text>
        </Stack>
      </Box>

      <Box padding="space.300">
        <Stack space="space.300">
          <SectionMessage appearance="information" title="How to get your token">
            <Text>
              Generate a personal access token from GitHub Settings → Developer settings → Personal access tokens. 
              Make sure to grant the necessary repository permissions.
            </Text>
          </SectionMessage>

          <Box 
            padding="space.300" 
            backgroundColor="color.background.neutral"
          >
            <Form onSubmit={handleSubmit(handleSaveToken)}>
              <FormSection>
                <Stack space="space.200">
                  <Box>
                    <Label labelFor={getFieldId("token")}>
                      GitHub Personal Access Token
                      <RequiredAsterisk />
                    </Label>
                    <Textfield
                      {...register("token", {
                        required: true,
                        minLength: 10
                      })}
                      placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                    />
                    {errors["token"] && (
                      <ErrorMessage>Please enter a valid GitHub token</ErrorMessage>
                    )}
                    {!touchedFields["token"] && !errors["token"] && (
                      <HelperMessage>
                        Enter your GitHub personal access token with repo permissions
                      </HelperMessage>
                    )}
                    {touchedFields["token"] && !errors["token"] && (
                      <ValidMessage>Token format looks good!</ValidMessage>
                    )}
                  </Box>
                </Stack>
              </FormSection>
              <FormFooter>
                <Button appearance="primary" type="submit">
                  Save Token
                </Button>
              </FormFooter>
            </Form>
          </Box>

          {success && (
            <SectionMessage appearance="confirmation" title="Success">
              <Text>Your token has been saved. You can now access your repositories.</Text>
            </SectionMessage>
          )}

          {error && (
            <SectionMessage appearance="error" title="Error">
              <Text>Failed to save token. Please check your connection and try again.</Text>
            </SectionMessage>
          )}
        </Stack>
      </Box>

      <Box padding="space.200">
        <Inline space="space.200">
          <Link to={PATHS.HOME}>Home</Link>
          <Link to={PATHS.PR_LIST}>View Repositories</Link>
        </Inline>
      </Box>
    </Stack>
  );
}

export default TokenPage;