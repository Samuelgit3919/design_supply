import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServiceDetailClient } from "./service-detail-client";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ id: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const service = services.find((s) => s.slug === id);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} — Design & Supply`,
    description: service.description,
  };
}

export default async function ServicePage({ params }: Props) {
  const { id } = await params;
  const service = services.find((s) => s.slug === id);
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}
