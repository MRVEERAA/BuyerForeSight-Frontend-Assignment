export const formatAddress = (address) => {
  return `${address.street}, ${address.suite}, ${address.city} - ${address.zipcode}`;
};

export const formatWebsite = (url) => {
  return `https://${url}`;
};
