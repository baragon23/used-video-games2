'use client';

import { GameListingRow } from '@/app/Types/GameListingRow';
import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Paper,
	Typography,
	styled,
	useTheme,
} from '@mui/material';

interface Props {
	condition: string;
	listings?: GameListingRow[];
}

const StyledTableCell = styled(TableCell)(({ theme }) => ({
	backgroundColor: theme.palette.primary.main,
}));

const EbayConditionTable = ({ condition, listings }: Props) => {
	const theme = useTheme();
	if (!listings?.length && /\brefurbished\b/i.test(condition)) return null;

	return (
		<TableContainer
			component={Paper}
			sx={{
				backgroundColor: theme.palette.primary.main,
				maxHeight: 440,
				mb: 4,
				overflowX: 'auto',
			}}
		>
			<Typography variant="h5" sx={{ margin: '1rem 1rem 0 1rem' }}>
				{condition} Condition
			</Typography>
			<Table size="small" sx={{ minWidth: '650px' }}>
				<TableHead>
					<TableRow>
						<StyledTableCell>
							Price
							<Typography sx={{ fontSize: '0.6rem' }}>Includes known shipping</Typography>
						</StyledTableCell>
						<StyledTableCell>Seller Feedback</StyledTableCell>
						<StyledTableCell>Description</StyledTableCell>
						<StyledTableCell>Ships From</StyledTableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{(listings ?? []).length > 0 ? (
						(listings ?? []).map((game) => (
							<TableRow
								key={game.id}
								hover
								sx={{ backgroundColor: '#616161', cursor: 'pointer' }}
								onClick={() => window.open(game.url, '_blank', 'noopener,noreferrer')}
							>
								<TableCell>{game.price}</TableCell>
								<TableCell>{game.feedback}</TableCell>
								<TableCell>
									<a
										href={game.url}
										target="_blank"
										rel="sponsored noopener noreferrer"
									>
										{game.title}
									</a>
								</TableCell>
								<TableCell>{game.location}</TableCell>
							</TableRow>
						))
					) : (
						<TableRow sx={{ backgroundColor: '#616161' }}>
							<TableCell colSpan={4}>
								<Typography variant="body2">
									No for-sale listings for this condition.
								</Typography>
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		</TableContainer>
	);
};

export default EbayConditionTable;
