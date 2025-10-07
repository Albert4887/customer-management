import { apiSlice } from "./apiSlice";

const customersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // GET /customers
    getCustomers: builder.query({
      query: () => "/customers",
      providesTags: ["Customers"],
    }),
    // GET single customer
    getCustomer: builder.query({
      query: (id) => `/customers/${id}`,
      providesTags: ["Customers"],
    }),
    // Create customer
    addCustomer: builder.mutation({
      query: (customer) => ({
        url: "/customers",
        method: "POST",
        body: customer,
      }),
      invalidatesTags: ["Customers"],
    }),
    // Update customer
    updateCustomer: builder.mutation({
      query: (customer) => ({
        url: `/customers/${customer.id}`,
        method: "PUT",
        body: customer,
      }),
      invalidatesTags: ["Customers"],
    }),
    // Delete customer
    deleteCustomer: builder.mutation({
      query: (id) => ({
        url: `/customers/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Customers"],
    }),
  }),
});

export const {
  useGetCustomersQuery,
  useGetCustomerQuery,
  useAddCustomerMutation,
  useUpdateCustomerMutation,
  useDeleteCustomerMutation,
} = customersApiSlice;
