import { prisma } from "../prisma/client";

export async function createFuelLog(payload: {
  vehicleId: string;
  date: Date;
  litres: number;
  pricePerLitre: number;
  mileage: number;
  expense: number;
  fuelEfficiency?: number;
}) {
  const vehicle = await prisma.vehicle.findUnique({ where: { id: payload.vehicleId } });
  if (!vehicle) throw { status: 404, message: "Vehicle not found" };

  const fuelEfficiency = payload.fuelEfficiency ?? (payload.litres > 0 ? payload.mileage / payload.litres : undefined);

  return prisma.fuelLog.create({
    data: {
      vehicleId: payload.vehicleId,
      date: payload.date,
      litres: payload.litres,
      pricePerLitre: payload.pricePerLitre,
      mileage: payload.mileage,
      expense: payload.expense,
      fuelEfficiency,
    },
  });
}

export async function updateFuelLog(fuelLogId: string, payload: Partial<{
  date: Date;
  litres: number;
  pricePerLitre: number;
  mileage: number;
  expense: number;
  fuelEfficiency: number;
}>) {
  return prisma.fuelLog.update({ where: { id: fuelLogId }, data: payload });
}

export async function getFuelLogById(fuelLogId: string) {
  return prisma.fuelLog.findUnique({ where: { id: fuelLogId }, include: { vehicle: true } });
}

export async function deleteFuelLog(fuelLogId: string) {
  return prisma.fuelLog.delete({ where: { id: fuelLogId } });
}

export async function listFuelLogs(query: {
  page?: number;
  limit?: number;
  search?: string;
  vehicleId?: string;
}) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const filters: any = {};

  if (query.vehicleId) filters.vehicleId = query.vehicleId;
  if (query.search) {
    filters.OR = [
      { vehicle: { numberPlate: { contains: query.search, mode: "insensitive" } } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.fuelLog.findMany({
      where: filters,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { date: "desc" },
      include: { vehicle: true },
    }),
    prisma.fuelLog.count({ where: filters }),
  ]);

  return {
    data,
    meta: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}
