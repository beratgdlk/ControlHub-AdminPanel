import type { Role } from "@controlhub/db/client";
import { RolePlain } from "@controlhub/db/prismabox/Role";
import { BaseFormatter } from "../../../utils";

export abstract class RoleFormatter {
  static response(data: Role) {
    const convertedData = BaseFormatter.convertData<typeof RolePlain.static>(data, RolePlain);
    return convertedData;
  }
}
