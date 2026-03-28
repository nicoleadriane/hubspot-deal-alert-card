import { useState, useEffect } from "react";
import {
  Alert,
  Flex,
  Text,
  Statistics,
  StatisticsItem,
  hubspot,
} from "@hubspot/ui-extensions";

// CONFIGURE: Change this to your deal property internal name
const PROPERTY_NAME = "hs_deal_stage_probability";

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
        const value = parseFloat(properties[PROPERTY_NAME]);
        setPropertyValue(isNaN(value) ? null : value);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [fetchCrmObjectProperties]);

  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return (
      <Alert title="Error" variant="error">
        Could not load deal property: {error}
      </Alert>
    );
  }

  if (propertyValue === null) {
    return (
      <Alert title="No Data" variant="warning">
        The property "{PROPERTY_NAME}" has no value for this deal.
      </Alert>
    );
  }

  const alertConfig = getAlertConfig(propertyValue);

  return (
    <Flex direction="column" gap="medium">
      <Statistics>
        <StatisticsItem label="Current Value" number={`${propertyValue}%`} />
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
      title: "On Target",
      message: "This deal is exactly at 100%. Everything is on track!",
    };
  }

  if (value > 100) {
    return {
      variant: "error",
      title: "Above Target",
      message: `This deal is at ${value}%, which is ${value - 100}% above the 100% target. Review may be needed.`,
    };
  }

  return {
    variant: "warning",
    title: "Below Target",
    message: `This deal is at ${value}%, which is ${100 - value}% below the 100% target. Action may be required.`,
    };
}
