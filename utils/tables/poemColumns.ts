import { h } from "vue";
import type { ColumnDef, Row } from "@tanstack/vue-table";
import type { Tables } from "@/types/database.types";

const navigateToPoemEdit = (row: Row<Tables<"poems">>) => {
  const slug = row.getValue("slug");
  navigateTo(`/admin/poem/${slug}`);
};

export const poemColumns: ColumnDef<Tables<"poems">>[] = [
  {
    accessorKey: "title",
    header: () => h("div", {}, "Title"),
    cell: ({ row }) => {
      return h(
        "div",
        {
          onClick: () => navigateToPoemEdit(row),
        },
        row.getValue("title")
      );
    },
  },
  {
    accessorKey: "description",
    header: () => h("div", {}, "Description"),
    cell: ({ row }) => {
      return h(
        "div",
        { onClick: () => navigateToPoemEdit(row) },
        row.getValue("description")
      );
    },
  },
  {
    accessorKey: "slug",
    header: () => h("div", {}, "Slug"),
    cell: ({ row }) => {
      return h(
        "div",
        { onClick: () => navigateToPoemEdit(row) },
        row.getValue("slug")
      );
    },
  },
];
