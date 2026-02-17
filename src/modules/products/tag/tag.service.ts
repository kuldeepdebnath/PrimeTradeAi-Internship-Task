import { hasPermission } from "../../roles";
import { JwtUser } from "../../auth/auth.validation";
import { ValidationException } from "../../../exceptions";
import { HttpStatus, Messages } from "../../../constants";
import {
  CreateTagDto,
  UpdateTagDto,
  TagFilterQueryDto,
} from "./tag.validation";
import {
  createTag,
  deleteTag,
  findAllTags,
  findTagById,
  updateTag,
} from "./tag.repository";

export async function createTagService(user: JwtUser, data: CreateTagDto) {
  const allowed = await hasPermission(user.id, "tag.create");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.AUTH.UNAUTHORIZED
    );
  }

  data.name = data.name.trim().toLocaleLowerCase();

  const tagData: any = {
    name: data.name,
    type: data.type ?? "feature",
    color: data.color ?? null,
    priority: data.priority ?? null,
  };

  if (data.config) {
    tagData.config = {
      display_in_card: data.config.display_in_card ?? false,
      display_in_pdp: data.config.display_in_pdp ?? false,
      searchable: data.config.searchable ?? true,
      visible_to_user: data.config.visible_to_user ?? true,
    };
  }

  return createTag(tagData);
}

export async function listTagsService(filters: TagFilterQueryDto) {
  return findAllTags(filters);
}

export async function getTagService(id: string) {
  const tag = await findTagById(id);
  if (!tag) {
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.TAG?.NOT_FOUND ?? "Tag not found"
    );
  }
  return tag;
}

export async function updateTagService(
  user: JwtUser,
  id: string,
  data: UpdateTagDto
) {
  const allowed = await hasPermission(user.id, "tag.update");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.AUTH.UNAUTHORIZED
    );
  }

  const existingTag = await findTagById(id);
  if (!existingTag) {
    throw new ValidationException(HttpStatus.NOT_FOUND, "Tag not found");
  }

  const updateData: any = {
    ...(data.name && { name: data.name.trim().toLowerCase() }),
    ...(data.type && { type: data.type }),
    ...(data.color !== undefined && { color: data.color }),
    ...(data.priority !== undefined && { priority: data.priority }),
  };

  if (data.config) {
    const configPayload = {
      display_in_card: data.config?.display_in_card ?? false,
      display_in_pdp: data.config?.display_in_pdp ?? false,
      searchable: data.config?.searchable ?? true,
      visible_to_user: data.config?.visible_to_user ?? true,
    };
    updateData.config = {
      ...configPayload,
    };
  }
  return updateTag(id, updateData);
}

export async function deleteTagService(user: JwtUser, id: string) {
  const allowed = await hasPermission(user.id, "tag.delete");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.AUTH.UNAUTHORIZED
    );
  }

  const tag = await findTagById(id);
  if (!tag) {
    throw new ValidationException(HttpStatus.NOT_FOUND, "Tag not found");
  }

  return deleteTag(id);
}
