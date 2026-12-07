import { baseApi } from "../../../store/api/baseApi";
import { API_ENDPOINTS } from "../../../constants/apiEndpoints";
import { formatDate } from "../../../utils/formatters";

export const galleryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getGallery: builder.query({
      query: () => API_ENDPOINTS.gallery.list,
      transformResponse: (response) => {
        const list = Array.isArray(response?.data) ? response.data : [];
        return list.flatMap((album) => {
          const images = Array.isArray(album?.images)
            ? album.images.filter((url) => typeof url === "string" && url.trim())
            : [];
          return images.map((src, index) => ({
            id: `${album?._id || album?.name}-${index}`,
            albumId: album?._id,
            title: album?.name || "AI Knots Moment",
            src: src.trim(),
            date: formatDate(album?.createdAt),
          }));
        });
      },
      providesTags: [{ type: "Gallery", id: "LIST" }],
    }),
  }),
});

export const { useGetGalleryQuery } = galleryApi;
