ALTER TABLE hourlane.leads
  DROP CONSTRAINT leads_industry_check,
  ADD CONSTRAINT leads_industry_check CHECK (
    industry IN ('shk', 'handwerk', 'dienstleistung', 'handel', 'industrie', 'technologie', 'sonstiges')
  ),
  ADD COLUMN service_interest varchar(20)
    CHECK (service_interest IN ('marketing', 'integration', 'strategie'));
