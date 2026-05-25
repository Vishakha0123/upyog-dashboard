export function generateSummary(data) {

  const cities = {};

  data.forEach((item) => {

    if (!cities[item.tenant]) {

      cities[item.tenant] = {
        total: 0,
        approved: 0,
        rejected: 0,
        pending: 0,
        collection: 0
      };
    }

    cities[item.tenant].total++;

    cities[item.tenant].collection +=
      item.collection_inr;

    if (item.status === "Approved") {
      cities[item.tenant].approved++;
    }

    if (item.status === "Rejected") {
      cities[item.tenant].rejected++;
    }

    if (item.status === "Pending") {
      cities[item.tenant].pending++;
    }

  });

  return cities;
}