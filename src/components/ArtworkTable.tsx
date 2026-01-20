import { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

interface Artwork {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
}

const ArtworkTable = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [page, setPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  // Persistent selection (IDs only ✅)
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const [loading, setLoading] = useState(false); // NEW

  const fetchArtworks = async (page: number) => {
    setLoading(true); // NEW
    try {
      const res = await fetch(
        `https://api.artic.edu/api/v1/artworks?page=${page}`
      );
      const json = await res.json();

      setArtworks(json.data);
      setTotalRecords(json.pagination.total);
    } finally {
      setLoading(false); // NEW
    }
  };

  useEffect(() => {
    fetchArtworks(page);
  }, [page]);

  // Derive selection for current page only
  const selectedRows = artworks.filter(a =>
    selectedIds.has(a.id)
  );

  const onRowSelect = (e: any) => {
    setSelectedIds(prev => new Set(prev).add(e.data.id));
  };

  const onRowUnselect = (e: any) => {
    setSelectedIds(prev => {
      const copy = new Set(prev);
      copy.delete(e.data.id);
      return copy;
    });
  };

  return (
    <DataTable
        value={artworks}
  paginator
  rows={12}
  totalRecords={totalRecords}
  lazy
  dataKey="id"
  first={(page - 1) * 12}
  selection={selectedRows}
  selectionMode="multiple"   // ✅ FIX 1
  onRowSelect={onRowSelect}
  onRowUnselect={onRowUnselect}
  onPage={(e) => setPage((e.page ?? 0) + 1)} // ✅ FIX 2
  showSelectAll={false}
  loading={loading}
    >
      <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} />
      <Column field="title" header="Title" />
      <Column field="place_of_origin" header="Place of Origin" />
      <Column field="artist_display" header="Artist" />
      <Column field="inscriptions" header="Inscriptions" />
      <Column field="date_start" header="Start Date" />
      <Column field="date_end" header="End Date" />
    </DataTable>
  );
};

export default ArtworkTable;
