import { h } from "vue";
import { Icon } from "#components";
import type { ColumnDef, Row } from "@tanstack/vue-table";
import type { Tables } from "@/types/database.types";
import { useEventBus } from "@vueuse/core";

const refreshTableBus = useEventBus("refresh-table");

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
  {
    id: "actions",
    cell: (cell) => {
      return h(Icon, {
        name: "material-symbols:delete-outline",
        size: "1.5em",
        class: "block!",
        onClick: async () => {
          const confirmDelete = await new Promise((resolve) => {
            const confirmDelete = confirm(
              `Are you sure you want to delete "${cell.row.original.title}"?`
            );
            resolve(confirmDelete);
          });

          if (confirmDelete) {
            const supabase = useSupabaseClient();
            await supabase
              .from("poems")
              .delete()
              .eq("id", cell.row.original.id);

            // Emit refresh event to parent DataTable
            refreshTableBus.emit();
          }
        },
      });
    },
  },
];
