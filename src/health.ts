interface Context {
  TWILIO_FUNCTION_NAME: string;
}

interface Event {}

export const handler = async (context: Context, event: Event, callback: Function) => {
  const response = new Twilio.Response();
  response.appendHeader('Content-Type', 'application/json');
  response.setBody({
    twilio_function_name: context.TWILIO_FUNCTION_NAME,
  });
  return callback(null, response);
};
