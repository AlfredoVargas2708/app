export interface Operation {
  operation_id: number;
  task: number;
  set_num: string | null;
  element_id: string;
  pedido: boolean;
  completo: boolean;
  cantidad: number;
  created_at: string;
  name: string;
  year: number;
  theme_id: number;
  num_parts: number;
  set_img_url: string;
  set_url: string;
  last_modified_dt: string;
  theme_name: string;
  part_num: string;
  color_id: number;
  element_name: string;
  element_img_url: string;
  color_name: string;
  color_rgb: string;
  part_cat_id: number;
  part_url: string;
  part_cat_name: string;
}
