import { useState, useEffect } from "react";
import {
  Alert,
  Flex,
  Text,
  Statistics,
  StatisticsItem,
  hubspot,
} from "@hubspot/ui-extensions";

const PROPERTY_NAME = "conferencia_distribuicao_percentual";

hubspot.extend(({ context, runServerlessFunction, actions }) => (
  <DealAlertCard
    context={context}
    runServerlessFunction={runServerlessFunction}
    fetchCrmObjectProperties={actions.fetchCrmObjectProperties}
  />
));

function DealAlertCard({ context, fetchCrmObjectProperties }) {
  const [propertyValue, setPropertyValue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCrmObjectProperties([PROPERTY_NAME])
      .then((properties) => {
        const raw = parseFloat(properties[PROPERTY_NAME]);
        const value = isNaN(raw) ? null : raw * 100;
        setPropertyValue(value);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [fetchCrmObjectProperties]);

  if (loading) {
    return <Text>Carregando...</Text>;
  }

  if (error) {
    return (
      <Alert title="Erro" variant="error">
        Não foi possível carregar a propriedade do deal: {error}
      </Alert>
    );
  }

  if (propertyValue === null) {
    return (
      <Alert title="Sem Dados" variant="warning">
        A propriedade "{PROPERTY_NAME}" não possui valor para este deal.
      </Alert>
    );
  }

  const alertConfig = getAlertConfig(propertyValue);

  return (
    <Flex direction="column" gap="medium">
      <Statistics>
        <StatisticsItem label="Valor Atual" number={`${propertyValue}%`} />
      </Statistics>

      <Alert title={alertConfig.title} variant={alertConfig.variant}>
        {alertConfig.message}
      </Alert>
    </Flex>
  );
}

function getAlertConfig(value) {
  if (value === 100) {
    return {
      variant: "success",
      title: "Na Meta",
      message: "Este deal está exatamente em 100%. Tudo certo!",
    };
  }

  if (value > 100) {
    return {
      variant: "error",
      title: "Acima da Meta",
      message: `Este deal está em ${value}%, ou seja, ${Math.round((value - 100) * 100) / 100}% acima da meta de 100%. Necessário revisão.`,
    };
  }

  return {
    variant: "warning",
    title: "Abaixo da Meta",
    message: `Este deal está em ${value}%, ou seja, ${Math.round((100 - value) * 100) / 100}% abaixo da meta de 100%. Ação necessária.`,
    };
}
